/**
 * Evihcra web filesystems.
 *
 * /in  - read-only, FileReaderSync-backed tree (zero copy from Blob/File).
 *        This is intentionally WORKERFS-compatible but is defined here so the
 *        wrapper can preserve empty directories and keep the upstream
 *        submodule untouched.
 *
 * /out - write-only backend backed by a pre-created OPFS
 *        FileSystemSyncAccessHandle. The worker opens the handle asynchronously
 *        before the synchronous WASM call starts; this backend then implements
 *        the POSIX-ish operations AtomicOutput needs (open/create, write,
 *        lseek, stat, unlink, link/rename) synchronously as required.
 */

addToLibrary({
  evihcra_fs__deps: ['$EVIHCRA_FS'],
  evihcra_fs: () => EVIHCRA_FS,
  $EVIHCRA_FS__deps: ['$FS'],
  $EVIHCRA_FS: {
    DIR_MODE: {{{ cDefs.S_IFDIR | 0o777 }}},
    FILE_MODE: {{{ cDefs.S_IFREG | 0o777 }}},
    reader: null,
    outputRoot: null,

    inputNodeOps: {
      getattr(node) {
        const isDir = FS.isDir(node.mode);
        return {
          dev: 1,
          ino: node.id,
          mode: node.mode,
          nlink: 1,
          uid: 0,
          gid: 0,
          rdev: 0,
          size: isDir ? 4096 : node.evSize,
          atime: new Date(node.atime),
          mtime: new Date(node.mtime),
          ctime: new Date(node.ctime),
          blksize: 4096,
          blocks: Math.ceil((isDir ? 0 : node.evSize) / 4096),
        };
      },
      setattr(node, attr) {
        for (const key of ["mode", "atime", "mtime", "ctime"]) {
          if (attr[key] != null) node[key] = attr[key];
        }
      },
      lookup(parent, name) {
        const child = parent.contents[name];
        if (!child) throw new FS.ErrnoError({{{ cDefs.ENOENT }}});
        return child;
      },
      mknod(parent, name, mode, dev) {
        throw new FS.ErrnoError({{{ cDefs.EPERM }}});
      },
      rename(oldNode, newDir, newName) {
        throw new FS.ErrnoError({{{ cDefs.EPERM }}});
      },
      unlink(parent, name) {
        throw new FS.ErrnoError({{{ cDefs.EPERM }}});
      },
      rmdir(parent, name) {
        throw new FS.ErrnoError({{{ cDefs.EPERM }}});
      },
      symlink(parent, newName, oldPath) {
        throw new FS.ErrnoError({{{ cDefs.EPERM }}});
      },
      readlink(node) {
        throw new FS.ErrnoError({{{ cDefs.EINVAL }}});
      },
      readdir(node) {
        return [".", "..", ...Object.keys(node.contents)];
      },
    },

    inputStreamOps: {
      read(stream, buffer, offset, length, position) {
        const blob = stream.node.evBlob;
        if (position >= stream.node.evSize) return 0;
        const count = Math.min(length, stream.node.evSize - position);
        const bytes = new Uint8Array(
          EVIHCRA_FS.reader.readAsArrayBuffer(blob.slice(position, position + count)),
        );
        buffer.set(bytes, offset);
        return count;
      },
      write(stream, buffer, offset, length, position) {
        throw new FS.ErrnoError({{{ cDefs.EIO }}});
      },
      llseek(stream, offset, whence) {
        let position = offset;
        if (whence === {{{ cDefs.SEEK_CUR }}}) {
          position += stream.position;
        } else if (whence === {{{ cDefs.SEEK_END }}}) {
          position += stream.node.evSize;
        }
        if (position < 0) throw new FS.ErrnoError({{{ cDefs.EINVAL }}});
        return position;
      },
      mmap() {
        throw new FS.ErrnoError({{{ cDefs.ENODEV }}});
      },
      close() {},
    },

    inputFs: {
      mount(mount) {
        if (!EVIHCRA_FS.reader) EVIHCRA_FS.reader = new FileReaderSync();
        const root = FS.createNode(null, "/", EVIHCRA_FS.DIR_MODE, 0);
        root.node_ops = EVIHCRA_FS.inputNodeOps;
        root.stream_ops = EVIHCRA_FS.inputStreamOps;
        root.contents = {};
        root.evSize = 4096;

        function makeDir(parent, name) {
          const node = FS.createNode(parent, name, EVIHCRA_FS.DIR_MODE, 0);
          node.node_ops = EVIHCRA_FS.inputNodeOps;
          node.stream_ops = EVIHCRA_FS.inputStreamOps;
          node.contents = {};
          node.evSize = 4096;
          parent.contents[name] = node;
          return node;
        }

        function ensurePath(path) {
          let node = root;
          for (const part of path.split("/")) {
            if (!part || part === ".") continue;
            node = node.contents[part] || makeDir(node, part);
          }
          return node;
        }

        for (const path of mount.opts.dirs || []) ensurePath(path);

        for (const item of mount.opts.files || []) {
          const parts = String(item.name || item.blob.name || "file")
            .split("/")
            .filter((part) => part && part !== ".");
          const name = parts.pop() || "file";
          const parent = ensurePath(parts.join("/"));
          if (parent.contents[name]) {
            throw new FS.ErrnoError({{{ cDefs.EEXIST }}});
          }
          const blob = item.blob;
          const node = FS.createNode(parent, name, EVIHCRA_FS.FILE_MODE, 0);
          node.node_ops = EVIHCRA_FS.inputNodeOps;
          node.stream_ops = EVIHCRA_FS.inputStreamOps;
          node.mode = EVIHCRA_FS.FILE_MODE;
          node.evBlob = blob;
          node.evSize = blob.size;
          node.mtime = node.atime = node.ctime = item.mtime ?? blob.lastModified ?? Date.now();
          parent.contents[name] = node;
        }
        return root;
      },
    },

    outputNodeOps: {
      getattr(node) {
        const isDir = FS.isDir(node.mode);
        const ctx = node.evCtx;
        return {
          dev: 1,
          ino: node.id,
          mode: node.mode,
          nlink: 1,
          uid: 0,
          gid: 0,
          rdev: 0,
          size: isDir ? 4096 : (ctx ? ctx.size : 0),
          atime: new Date(node.atime),
          mtime: new Date(ctx ? ctx.mtime : node.mtime),
          ctime: new Date(ctx ? ctx.mtime : node.ctime),
          blksize: 4096,
          blocks: Math.ceil((isDir ? 0 : ctx ? ctx.size : 0) / 4096),
        };
      },
      setattr(node, attr) {
        if (attr.mtime != null && node.evCtx) node.evCtx.mtime = attr.mtime;
      },
      lookup(parent, name) {
        const child = parent.contents[name];
        if (!child) throw new FS.ErrnoError({{{ cDefs.ENOENT }}});
        return child;
      },
      mknod(parent, name, mode, dev) {
        if (parent.contents[name]) throw new FS.ErrnoError({{{ cDefs.EEXIST }}});
        const ctx = parent.evCtx;
        if (!ctx) throw new FS.ErrnoError({{{ cDefs.EIO }}});
        const node = FS.createNode(parent, name, EVIHCRA_FS.FILE_MODE, 0);
        node.node_ops = EVIHCRA_FS.outputNodeOps;
        node.stream_ops = EVIHCRA_FS.outputStreamOps;
        node.mode = EVIHCRA_FS.FILE_MODE;
        node.evCtx = ctx;
        parent.contents[name] = node;
        return node;
      },
      unlink(parent, name) {
        const node = parent.contents[name];
        if (!node) throw new FS.ErrnoError({{{ cDefs.ENOENT }}});
        delete parent.contents[name];
        FS.hashRemoveNode(node);
        return 0;
      },
      rename(oldNode, newDir, newName) {
        if (oldNode.parent.contents[oldNode.name] === oldNode) {
          delete oldNode.parent.contents[oldNode.name];
        }
        oldNode.name = newName;
        oldNode.parent = newDir;
        newDir.contents[newName] = oldNode;
        return 0;
      },
      link(parent, newName, oldPath) {
        if (parent.contents[newName]) throw new FS.ErrnoError({{{ cDefs.EEXIST }}});
        const oldNode = FS.lookupPath(oldPath, { follow: true }).node;
        if (!oldNode || !oldNode.evCtx) throw new FS.ErrnoError({{{ cDefs.ENOENT }}});
        const node = FS.createNode(parent, newName, EVIHCRA_FS.FILE_MODE, 0);
        node.node_ops = EVIHCRA_FS.outputNodeOps;
        node.stream_ops = EVIHCRA_FS.outputStreamOps;
        node.mode = EVIHCRA_FS.FILE_MODE;
        node.evCtx = oldNode.evCtx;
        parent.contents[newName] = node;
        return 0;
      },
      rmdir(parent, name) {
        throw new FS.ErrnoError({{{ cDefs.EPERM }}});
      },
      symlink(parent, newName, oldPath) {
        throw new FS.ErrnoError({{{ cDefs.EPERM }}});
      },
      readlink(node) {
        throw new FS.ErrnoError({{{ cDefs.EINVAL }}});
      },
      readdir(node) {
        return [".", "..", ...Object.keys(node.contents)];
      },
    },

    outputStreamOps: {
      open(stream) {
        const ctx = stream.node.evCtx;
        if (!ctx || ctx.closed) throw new FS.ErrnoError({{{ cDefs.EIO }}});
        // The OPFS file was created before the run. Start every output from
        // an empty file even if a previous interrupted run left data behind.
        ctx.handle.truncate(0);
        ctx.size = 0;
        ctx.mtime = Date.now();
        ctx.open = true;
      },
      read(stream, buffer, offset, length, position) {
        const ctx = stream.node.evCtx;
        if (position >= ctx.size) return 0;
        const count = Math.min(length, ctx.size - position);
        const bytes = new Uint8Array(count);
        const n = ctx.handle.read(bytes, { at: position });
        buffer.set(bytes.subarray(0, n), offset);
        return n;
      },
      write(stream, buffer, offset, length, position) {
        const ctx = stream.node.evCtx;
        if (!ctx || ctx.closed) throw new FS.ErrnoError({{{ cDefs.EIO }}});
        if (length === 0) return 0;
        const view = buffer.subarray(offset, offset + length);
        const written = ctx.handle.write(view, { at: position });
        const end = position + written;
        if (end > ctx.size) ctx.size = end;
        ctx.mtime = Date.now();
        return written;
      },
      llseek(stream, offset, whence) {
        const ctx = stream.node.evCtx;
        let position = offset;
        if (whence === {{{ cDefs.SEEK_CUR }}}) {
          position += stream.position;
        } else if (whence === {{{ cDefs.SEEK_END }}}) {
          position += ctx ? ctx.size : 0;
        }
        if (position < 0) throw new FS.ErrnoError({{{ cDefs.EINVAL }}});
        return position;
      },
      fsync(stream) {
        stream.node.evCtx.handle.flush();
        return 0;
      },
      flush(stream) {
        stream.node.evCtx.handle.flush();
        return 0;
      },
      close(stream) {
        const ctx = stream.node.evCtx;
        if (ctx && !ctx.closed) {
          ctx.handle.flush();
          ctx.open = false;
        }
        return 0;
      },
      mmap() {
        throw new FS.ErrnoError({{{ cDefs.ENODEV }}});
      },
    },

    outputFs: {
      mount(mount) {
        const ctx = {
          handle: mount.opts.handle,
          fileHandle: mount.opts.fileHandle,
          size: 0,
          mtime: Date.now(),
          open: false,
          closed: false,
        };
        const root = FS.createNode(null, "/", EVIHCRA_FS.DIR_MODE, 0);
        root.node_ops = EVIHCRA_FS.outputNodeOps;
        root.stream_ops = EVIHCRA_FS.outputStreamOps;
        root.contents = {};
        root.evCtx = ctx;
        root.evSize = 4096;
        return root;
      },
    },

    ensureDir(path) {
      try {
        FS.mkdir(path);
      } catch (error) {
        if (!(error instanceof FS.ErrnoError) || error.errno !== {{{ cDefs.EEXIST }}}) throw error;
      }
    },

    mountInput(files, dirs) {
      EVIHCRA_FS.ensureDir("/in");
      EVIHCRA_FS.inputRoot = FS.mount(EVIHCRA_FS.inputFs, { files: files || [], dirs: dirs || [] }, "/in");
      return EVIHCRA_FS.inputRoot;
    },

    unmountInput() {
      if (!EVIHCRA_FS.inputRoot) return;
      try {
        FS.unmount("/in");
      } catch (error) {
        // The mount may already be gone after an aborted run.
      }
      EVIHCRA_FS.inputRoot = null;
    },

    mountOutput(fileHandle, handle) {
      EVIHCRA_FS.ensureDir("/out");
      const root = FS.mount(EVIHCRA_FS.outputFs, { fileHandle, handle }, "/out");
      EVIHCRA_FS.outputRoot = root;
      return root;
    },

    finishOutput() {
      const root = EVIHCRA_FS.outputRoot;
      if (!root) return null;
      const ctx = root.evCtx;
      if (!ctx.closed) {
        ctx.handle.flush();
        ctx.handle.close();
        ctx.closed = true;
      }
      return ctx.fileHandle.getFile();
    },

    abortOutput() {
      const root = EVIHCRA_FS.outputRoot;
      if (!root) return;
      const ctx = root.evCtx;
      EVIHCRA_FS.outputRoot = null;
      try {
        FS.unmount("/out");
      } catch (error) {
        // ignore
      }
      if (!ctx.closed) {
        try {
          ctx.handle.close();
        } catch (error) {
          // ignore
        }
        ctx.closed = true;
      }
    },

    unmountOutput() {
      if (!EVIHCRA_FS.outputRoot) return;
      try {
        FS.unmount("/out");
      } catch (error) {
        // ignore
      }
      EVIHCRA_FS.outputRoot = null;
    },
  },
  $EVIHCRA_FS__postset: 'Module["EVIHCRA_FS"] = EVIHCRA_FS;',
});
