var tu = Object.create;
var ai = Object.defineProperty;
var nu = Object.getOwnPropertyDescriptor;
var ru = Object.getOwnPropertyNames;
var ou = Object.getPrototypeOf,
  iu = Object.prototype.hasOwnProperty;
var xc = ((o) =>
  typeof require < "u"
    ? require
    : typeof Proxy < "u"
      ? new Proxy(o, { get: (n, r) => (typeof require < "u" ? require : n)[r] })
      : o)(function (o) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + o + '" is not supported');
});
var au = (o, n) => () => {
    try {
      return (n || o((n = { exports: {} }).exports, n), n.exports);
    } catch (r) {
      throw ((n = 0), r);
    }
  },
  _u = (o, n) => {
    for (var r in n) ai(o, r, { get: n[r], enumerable: !0 });
  },
  su = (o, n, r, e) => {
    if ((n && typeof n == "object") || typeof n == "function")
      for (let f of ru(n))
        !iu.call(o, f) &&
          f !== r &&
          ai(o, f, {
            get: () => n[f],
            enumerable: !(e = nu(n, f)) || e.enumerable,
          });
    return o;
  };
var fu = (o, n, r) => (
  (r = o != null ? tu(ou(o)) : {}),
  su(
    n || !o || !o.__esModule
      ? ai(r, "default", { value: o, enumerable: !0 })
      : r,
    o,
  )
);
var Jc = au((Vc, Ro) => {
  var mi = (() => {
    var o = typeof document < "u" ? document.currentScript?.src : void 0;
    return async function (n = {}) {
      var r,
        e = n,
        f = typeof window == "object",
        p = typeof WorkerGlobalScope < "u",
        d =
          typeof process == "object" &&
          process.versions?.node &&
          process.type != "renderer",
        l = "./this.program",
        g = (t, i) => {
          throw i;
        };
      typeof __filename < "u"
        ? (o = __filename)
        : p && (o = self.location.href);
      var w = "",
        D,
        I;
      if (d) {
        var E = xc("fs");
        ((w = __dirname + "/"),
          (I = (t) => ((t = F(t) ? new URL(t) : t), E.readFileSync(t))),
          (D = async (t) => (
            (t = F(t) ? new URL(t) : t),
            E.readFileSync(t, void 0)
          )),
          1 < process.argv.length && (l = process.argv[1].replace(/\\/g, "/")),
          process.argv.slice(2),
          (g = (t, i) => {
            throw ((process.exitCode = t), i);
          }));
      } else if (f || p) {
        try {
          w = new URL(".", o).href;
        } catch {}
        (p &&
          (I = (t) => {
            var i = new XMLHttpRequest();
            return (
              i.open("GET", t, !1),
              (i.responseType = "arraybuffer"),
              i.send(null),
              new Uint8Array(i.response)
            );
          }),
          (D = async (t) => {
            if (F(t))
              return new Promise((a, c) => {
                var u = new XMLHttpRequest();
                (u.open("GET", t, !0),
                  (u.responseType = "arraybuffer"),
                  (u.onload = () => {
                    u.status == 200 || (u.status == 0 && u.response)
                      ? a(u.response)
                      : c(u.status);
                  }),
                  (u.onerror = c),
                  u.send(null));
              });
            var i = await fetch(t, { credentials: "same-origin" });
            if (i.ok) return i.arrayBuffer();
            throw Error(i.status + " : " + i.url);
          }));
      }
      var N = console.log.bind(console),
        L = console.error.bind(console),
        R,
        H = !1,
        F = (t) => t.startsWith("file://"),
        V,
        W,
        O,
        A,
        C,
        ae,
        v,
        $,
        le,
        Ue,
        Ge,
        Kt = !1;
      function or() {
        var t = O.buffer;
        ((A = new Int8Array(t)),
          (ae = new Int16Array(t)),
          (C = new Uint8Array(t)),
          new Uint16Array(t),
          (v = new Int32Array(t)),
          ($ = new Uint32Array(t)),
          (le = new Float32Array(t)),
          (Ue = new Float64Array(t)),
          (Ge = new BigInt64Array(t)),
          new BigUint64Array(t));
      }
      function be(t) {
        throw (
          e.onAbort?.(t),
          (t = "Aborted(" + t + ")"),
          L(t),
          (H = !0),
          (t = new WebAssembly.RuntimeError(
            t + ". Build with -sASSERTIONS for more info.",
          )),
          W?.(t),
          t
        );
      }
      var un;
      async function io(t) {
        if (!R)
          try {
            var i = await D(t);
            return new Uint8Array(i);
          } catch {}
        if (t == un && R) t = new Uint8Array(R);
        else if (I) t = I(t);
        else throw "both async and sync fetching of the wasm failed";
        return t;
      }
      async function zo(t, i) {
        try {
          var a = await io(t);
          return await WebAssembly.instantiate(a, i);
        } catch (c) {
          (L(`failed to asynchronously prepare wasm: ${c}`), be(c));
        }
      }
      async function Vo(t) {
        var i = un;
        if (!R && !F(i) && !d)
          try {
            var a = fetch(i, { credentials: "same-origin" });
            return await WebAssembly.instantiateStreaming(a, t);
          } catch (c) {
            (L(`wasm streaming compile failed: ${c}`),
              L("falling back to ArrayBuffer instantiation"));
          }
        return zo(i, t);
      }
      class Jo {
        name = "ExitStatus";
        constructor(i) {
          ((this.message = `Program terminated with exit(${i})`),
            (this.status = i));
        }
      }
      var ao = (t) => {
          for (; 0 < t.length;) t.shift()(e);
        },
        vr = [],
        Er = [],
        qo = () => {
          var t = e.preRun.shift();
          Er.push(t);
        };
      function ln(t, i = "i8") {
        switch ((i.endsWith("*") && (i = "*"), i)) {
          case "i1":
            return A[t];
          case "i8":
            return A[t];
          case "i16":
            return ae[t >> 1];
          case "i32":
            return v[t >> 2];
          case "i64":
            return Ge[t >> 3];
          case "float":
            return le[t >> 2];
          case "double":
            return Ue[t >> 3];
          case "*":
            return $[t >> 2];
          default:
            be(`invalid type for getValue: ${i}`);
        }
      }
      var _o = !0;
      function Pr(t, i, a = "i8") {
        switch ((a.endsWith("*") && (a = "*"), a)) {
          case "i1":
            A[t] = i;
            break;
          case "i8":
            A[t] = i;
            break;
          case "i16":
            ae[t >> 1] = i;
            break;
          case "i32":
            v[t >> 2] = i;
            break;
          case "i64":
            Ge[t >> 3] = BigInt(i);
            break;
          case "float":
            le[t >> 2] = i;
            break;
          case "double":
            Ue[t >> 3] = i;
            break;
          case "*":
            $[t >> 2] = i;
            break;
          default:
            be(`invalid type for setValue: ${a}`);
        }
      }
      var Sr = typeof TextDecoder < "u" ? new TextDecoder() : void 0,
        Se = (t, i = 0) => {
          for (var a = i, c = a + void 0; t[a] && !(a >= c);) ++a;
          if (16 < a - i && t.buffer && Sr) return Sr.decode(t.subarray(i, a));
          for (c = ""; i < a;) {
            var u = t[i++];
            if (u & 128) {
              var b = t[i++] & 63;
              if ((u & 224) == 192)
                c += String.fromCharCode(((u & 31) << 6) | b);
              else {
                var T = t[i++] & 63;
                ((u =
                  (u & 240) == 224
                    ? ((u & 15) << 12) | (b << 6) | T
                    : ((u & 7) << 18) | (b << 12) | (T << 6) | (t[i++] & 63)),
                  65536 > u
                    ? (c += String.fromCharCode(u))
                    : ((u -= 65536),
                      (c += String.fromCharCode(
                        55296 | (u >> 10),
                        56320 | (u & 1023),
                      ))));
              }
            } else c += String.fromCharCode(u);
          }
          return c;
        },
        Oe = (t) => (t ? Se(C, t) : "");
      class ir {
        constructor(i) {
          this.Df = i - 24;
        }
        hg(i, a) {
          (($[(this.Df + 16) >> 2] = 0),
            ($[(this.Df + 4) >> 2] = i),
            ($[(this.Df + 8) >> 2] = a));
        }
      }
      var hn = 0,
        so = 0,
        Tt = () => {
          var t = v[+Fr >> 2];
          return ((Fr += 4), t);
        },
        Or = (t, i) => {
          for (var a = 0, c = t.length - 1; 0 <= c; c--) {
            var u = t[c];
            u === "."
              ? t.splice(c, 1)
              : u === ".."
                ? (t.splice(c, 1), a++)
                : a && (t.splice(c, 1), a--);
          }
          if (i) for (; a; a--) t.unshift("..");
          return t;
        },
        Pn = (t) => {
          var i = t.charAt(0) === "/",
            a = t.slice(-1) === "/";
          return (
            (t = Or(
              t.split("/").filter((c) => !!c),
              !i,
            ).join("/")) ||
              i ||
              (t = "."),
            t && a && (t += "/"),
            (i ? "/" : "") + t
          );
        },
        Hn = (t) => {
          var i =
            /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/
              .exec(t)
              .slice(1);
          return (
            (t = i[0]),
            (i = i[1]),
            !t && !i ? "." : ((i &&= i.slice(0, -1)), t + i)
          );
        },
        Qt = (t) => t && t.match(/([^\/]+|\/)\/*$/)[1],
        Un = (t, i) => Pn(t + "/" + i),
        fo = () => {
          if (d) {
            var t = xc("crypto");
            return (i) => t.randomFillSync(i);
          }
          return (i) => crypto.getRandomValues(i);
        },
        po = (t) => {
          (po = fo())(t);
        },
        ar = (...t) => {
          for (var i = "", a = !1, c = t.length - 1; -1 <= c && !a; c--) {
            if (((a = 0 <= c ? t[c] : m.cwd()), typeof a != "string"))
              throw new TypeError("Arguments to path.resolve must be strings");
            if (!a) return "";
            ((i = a + "/" + i), (a = a.charAt(0) === "/"));
          }
          return (
            (i = Or(
              i.split("/").filter((u) => !!u),
              !a,
            ).join("/")),
            (a ? "/" : "") + i || "."
          );
        },
        co = (t, i) => {
          function a(T) {
            for (var U = 0; U < T.length && T[U] === ""; U++);
            for (var Y = T.length - 1; 0 <= Y && T[Y] === ""; Y--);
            return U > Y ? [] : T.slice(U, Y - U + 1);
          }
          ((t = ar(t).slice(1)),
            (i = ar(i).slice(1)),
            (t = a(t.split("/"))),
            (i = a(i.split("/"))));
          for (var c = Math.min(t.length, i.length), u = c, b = 0; b < c; b++)
            if (t[b] !== i[b]) {
              u = b;
              break;
            }
          for (c = [], b = u; b < t.length; b++) c.push("..");
          return ((c = c.concat(i.slice(u))), c.join("/"));
        },
        kr = [],
        Rr = (t) => {
          for (var i = 0, a = 0; a < t.length; ++a) {
            var c = t.charCodeAt(a);
            127 >= c
              ? i++
              : 2047 >= c
                ? (i += 2)
                : 55296 <= c && 57343 >= c
                  ? ((i += 4), ++a)
                  : (i += 3);
          }
          return i;
        },
        mn = (t, i, a, c) => {
          if (!(0 < c)) return 0;
          var u = a;
          c = a + c - 1;
          for (var b = 0; b < t.length; ++b) {
            var T = t.codePointAt(b);
            if (127 >= T) {
              if (a >= c) break;
              i[a++] = T;
            } else if (2047 >= T) {
              if (a + 1 >= c) break;
              ((i[a++] = 192 | (T >> 6)), (i[a++] = 128 | (T & 63)));
            } else if (65535 >= T) {
              if (a + 2 >= c) break;
              ((i[a++] = 224 | (T >> 12)),
                (i[a++] = 128 | ((T >> 6) & 63)),
                (i[a++] = 128 | (T & 63)));
            } else {
              if (a + 3 >= c) break;
              ((i[a++] = 240 | (T >> 18)),
                (i[a++] = 128 | ((T >> 12) & 63)),
                (i[a++] = 128 | ((T >> 6) & 63)),
                (i[a++] = 128 | (T & 63)),
                b++);
            }
          }
          return ((i[a] = 0), a - u);
        },
        s = (t, i) => {
          var a = Array(Rr(t) + 1);
          return ((t = mn(t, a, 0, a.length)), i && (a.length = t), a);
        },
        uo = [];
      function y(t, i) {
        ((uo[t] = { input: [], output: [], Xf: i }), _r(t, x));
      }
      var x = {
          open(t) {
            var i = uo[t.node.rdev];
            if (!i) throw new m.Ef(43);
            ((t.tty = i), (t.seekable = !1));
          },
          close(t) {
            t.tty.Xf.fsync(t.tty);
          },
          fsync(t) {
            t.tty.Xf.fsync(t.tty);
          },
          read(t, i, a, c) {
            if (!t.tty || !t.tty.Xf.Fg) throw new m.Ef(60);
            for (var u = 0, b = 0; b < c; b++) {
              try {
                var T = t.tty.Xf.Fg(t.tty);
              } catch {
                throw new m.Ef(29);
              }
              if (T === void 0 && u === 0) throw new m.Ef(6);
              if (T == null) break;
              (u++, (i[a + b] = T));
            }
            return (u && (t.node.atime = Date.now()), u);
          },
          write(t, i, a, c) {
            if (!t.tty || !t.tty.Xf.wg) throw new m.Ef(60);
            try {
              for (var u = 0; u < c; u++) t.tty.Xf.wg(t.tty, i[a + u]);
            } catch {
              throw new m.Ef(29);
            }
            return (c && (t.node.mtime = t.node.ctime = Date.now()), u);
          },
        },
        S = {
          Fg() {
            e: {
              if (!kr.length) {
                var t = null;
                if (d) {
                  var i = Buffer.alloc(256),
                    a = 0,
                    c = process.stdin.fd;
                  try {
                    a = E.readSync(c, i, 0, 256);
                  } catch (u) {
                    if (u.toString().includes("EOF")) a = 0;
                    else throw u;
                  }
                  0 < a && (t = i.slice(0, a).toString("utf-8"));
                } else
                  typeof window < "u" &&
                    typeof window.prompt == "function" &&
                    ((t = window.prompt("Input: ")),
                    t !== null &&
                      (t += `
`));
                if (!t) {
                  t = null;
                  break e;
                }
                kr = s(t, !0);
              }
              t = kr.shift();
            }
            return t;
          },
          wg(t, i) {
            i === null || i === 10
              ? (N(Se(t.output)), (t.output = []))
              : i != 0 && t.output.push(i);
          },
          fsync(t) {
            0 < t.output?.length && (N(Se(t.output)), (t.output = []));
          },
          ph() {
            return {
              Ch: 25856,
              Eh: 5,
              Bh: 191,
              Dh: 35387,
              Ah: [
                3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0,
                0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
              ],
            };
          },
          qh() {
            return 0;
          },
          rh() {
            return [24, 80];
          },
        },
        M = {
          wg(t, i) {
            i === null || i === 10
              ? (L(Se(t.output)), (t.output = []))
              : i != 0 && t.output.push(i);
          },
          fsync(t) {
            0 < t.output?.length && (L(Se(t.output)), (t.output = []));
          },
        },
        B = (t) => {
          t = 65536 * Math.ceil(t / 65536);
          var i = Dc(65536, t);
          return (i && C.fill(0, i, i + t), i);
        },
        k = {
          Tf: null,
          Kf() {
            return k.createNode(null, "/", 16895, 0);
          },
          createNode(t, i, a, c) {
            if ((a & 61440) === 24576 || m.isFIFO(a)) throw new m.Ef(63);
            return (
              k.Tf ||
                (k.Tf = {
                  dir: {
                    node: {
                      Pf: k.Ff.Pf,
                      Rf: k.Ff.Rf,
                      lookup: k.Ff.lookup,
                      Wf: k.Ff.Wf,
                      rename: k.Ff.rename,
                      unlink: k.Ff.unlink,
                      rmdir: k.Ff.rmdir,
                      readdir: k.Ff.readdir,
                      symlink: k.Ff.symlink,
                    },
                    stream: { Nf: k.Gf.Nf },
                  },
                  file: {
                    node: { Pf: k.Ff.Pf, Rf: k.Ff.Rf },
                    stream: {
                      Nf: k.Gf.Nf,
                      read: k.Gf.read,
                      write: k.Gf.write,
                      bg: k.Gf.bg,
                      eg: k.Gf.eg,
                    },
                  },
                  link: {
                    node: { Pf: k.Ff.Pf, Rf: k.Ff.Rf, readlink: k.Ff.readlink },
                    stream: {},
                  },
                  Bg: { node: { Pf: k.Ff.Pf, Rf: k.Ff.Rf }, stream: m.Pg },
                }),
              (a = m.createNode(t, i, a, c)),
              st(a.mode)
                ? ((a.Ff = k.Tf.dir.node),
                  (a.Gf = k.Tf.dir.stream),
                  (a.Hf = {}))
                : m.isFile(a.mode)
                  ? ((a.Ff = k.Tf.file.node),
                    (a.Gf = k.Tf.file.stream),
                    (a.Mf = 0),
                    (a.Hf = null))
                  : (a.mode & 61440) === 40960
                    ? ((a.Ff = k.Tf.link.node), (a.Gf = k.Tf.link.stream))
                    : (a.mode & 61440) === 8192 &&
                      ((a.Ff = k.Tf.Bg.node), (a.Gf = k.Tf.Bg.stream)),
              (a.atime = a.mtime = a.ctime = Date.now()),
              t && ((t.Hf[i] = a), (t.atime = t.mtime = t.ctime = a.atime)),
              a
            );
          },
          Nh(t) {
            return t.Hf
              ? t.Hf.subarray
                ? t.Hf.subarray(0, t.Mf)
                : new Uint8Array(t.Hf)
              : new Uint8Array(0);
          },
          Ff: {
            Pf(t) {
              var i = {};
              return (
                (i.dev = (t.mode & 61440) === 8192 ? t.id : 1),
                (i.ino = t.id),
                (i.mode = t.mode),
                (i.nlink = 1),
                (i.uid = 0),
                (i.gid = 0),
                (i.rdev = t.rdev),
                st(t.mode)
                  ? (i.size = 4096)
                  : m.isFile(t.mode)
                    ? (i.size = t.Mf)
                    : (t.mode & 61440) === 40960
                      ? (i.size = t.link.length)
                      : (i.size = 0),
                (i.atime = new Date(t.atime)),
                (i.mtime = new Date(t.mtime)),
                (i.ctime = new Date(t.ctime)),
                (i.blksize = 4096),
                (i.blocks = Math.ceil(i.size / i.blksize)),
                i
              );
            },
            Rf(t, i) {
              for (var a of ["mode", "atime", "mtime", "ctime"])
                i[a] != null && (t[a] = i[a]);
              i.size !== void 0 &&
                ((i = i.size),
                t.Mf != i &&
                  (i == 0
                    ? ((t.Hf = null), (t.Mf = 0))
                    : ((a = t.Hf),
                      (t.Hf = new Uint8Array(i)),
                      a && t.Hf.set(a.subarray(0, Math.min(i, t.Mf))),
                      (t.Mf = i))));
            },
            lookup() {
              throw (
                k.lg ||
                  ((k.lg = new m.Ef(44)),
                  (k.lg.stack = "<generic error, no stack>")),
                k.lg
              );
            },
            Wf(t, i, a, c) {
              return k.createNode(t, i, a, c);
            },
            rename(t, i, a) {
              try {
                var c = gn(i, a);
              } catch {}
              if (c) {
                if (st(t.mode)) for (var u in c.Hf) throw new m.Ef(55);
                jr(c);
              }
              (delete t.parent.Hf[t.name],
                (i.Hf[a] = t),
                (t.name = a),
                (i.ctime =
                  i.mtime =
                  t.parent.ctime =
                  t.parent.mtime =
                    Date.now()));
            },
            unlink(t, i) {
              (delete t.Hf[i], (t.ctime = t.mtime = Date.now()));
            },
            rmdir(t, i) {
              var a = gn(t, i),
                c;
              for (c in a.Hf) throw new m.Ef(55);
              (delete t.Hf[i], (t.ctime = t.mtime = Date.now()));
            },
            readdir(t) {
              return [".", "..", ...Object.keys(t.Hf)];
            },
            symlink(t, i, a) {
              return ((t = k.createNode(t, i, 41471, 0)), (t.link = a), t);
            },
            readlink(t) {
              if ((t.mode & 61440) !== 40960) throw new m.Ef(28);
              return t.link;
            },
          },
          Gf: {
            read(t, i, a, c, u) {
              var b = t.node.Hf;
              if (u >= t.node.Mf) return 0;
              if (((t = Math.min(t.node.Mf - u, c)), 8 < t && b.subarray))
                i.set(b.subarray(u, u + t), a);
              else for (c = 0; c < t; c++) i[a + c] = b[u + c];
              return t;
            },
            write(t, i, a, c, u, b) {
              if ((i.buffer === A.buffer && (b = !1), !c)) return 0;
              if (
                ((t = t.node),
                (t.mtime = t.ctime = Date.now()),
                i.subarray && (!t.Hf || t.Hf.subarray))
              ) {
                if (b) return ((t.Hf = i.subarray(a, a + c)), (t.Mf = c));
                if (t.Mf === 0 && u === 0)
                  return ((t.Hf = i.slice(a, a + c)), (t.Mf = c));
                if (u + c <= t.Mf)
                  return (t.Hf.set(i.subarray(a, a + c), u), c);
              }
              b = u + c;
              var T = t.Hf ? t.Hf.length : 0;
              if (
                (T >= b ||
                  ((b = Math.max(b, (T * (1048576 > T ? 2 : 1.125)) >>> 0)),
                  T != 0 && (b = Math.max(b, 256)),
                  (T = t.Hf),
                  (t.Hf = new Uint8Array(b)),
                  0 < t.Mf && t.Hf.set(T.subarray(0, t.Mf), 0)),
                t.Hf.subarray && i.subarray)
              )
                t.Hf.set(i.subarray(a, a + c), u);
              else for (b = 0; b < c; b++) t.Hf[u + b] = i[a + b];
              return ((t.Mf = Math.max(t.Mf, u + c)), c);
            },
            Nf(t, i, a) {
              if (
                (a === 1
                  ? (i += t.position)
                  : a === 2 && m.isFile(t.node.mode) && (i += t.node.Mf),
                0 > i)
              )
                throw new m.Ef(28);
              return i;
            },
            bg(t, i, a, c, u) {
              if (!m.isFile(t.node.mode)) throw new m.Ef(43);
              if (((t = t.node.Hf), u & 2 || !t || t.buffer !== A.buffer)) {
                if (((c = !0), (u = B(i)), !u)) throw new m.Ef(48);
                t &&
                  ((0 < a || a + i < t.length) &&
                    (t.subarray
                      ? (t = t.subarray(a, a + i))
                      : (t = Array.prototype.slice.call(t, a, a + i))),
                  A.set(t, u));
              } else ((c = !1), (u = t.byteOffset));
              return { Df: u, Ag: c };
            },
            eg(t, i, a, c) {
              return (k.Gf.write(t, i, 0, c, a, !1), 0);
            },
          },
        },
        Z = (t, i) => {
          var a = 0;
          return (t && (a |= 365), i && (a |= 146), a);
        },
        de = async (t) => ((t = await D(t)), new Uint8Array(t)),
        We = 0,
        At = null,
        je = () => {
          if ((We--, e.monitorRunDependencies?.(We), We == 0 && At)) {
            var t = At;
            ((At = null), t());
          }
        },
        Ar = () => {
          (We++, e.monitorRunDependencies?.(We));
        },
        Lr = [],
        lo = async (t, i) => {
          typeof Browser < "u" && Browser.hg();
          for (var a of Lr) if (a.canHandle(i)) return a.handle(t, i);
          return t;
        },
        Mr = async (t, i, a, c, u, b, T, U) => {
          var Y = i ? ar(Pn(t + "/" + i)) : t,
            X = `cp ${Y}`;
          Ar(X);
          try {
            var we = a;
            (typeof a == "string" && (we = await de(a)),
              (we = await lo(we, Y)),
              U?.(),
              b || Xo(t, i, we, c, u, T));
          } finally {
            je(X);
          }
        };
      function _r(t, i) {
        m.Dg[t] = { Gf: i };
      }
      function st(t) {
        return (t & 61440) === 16384;
      }
      function gn(t, i) {
        var a = st(t.mode) ? ((a = Wn(t, "x")) ? a : t.Ff.lookup ? 0 : 2) : 54;
        if (a) throw new m.Ef(a);
        for (a = m.Sf[Yo(t.id, i)]; a; a = a.cg) {
          var c = a.name;
          if (a.parent.id === t.id && c === i) return a;
        }
        return m.lookup(t, i);
      }
      function jr(t) {
        var i = Yo(t.parent.id, t.name);
        if (m.Sf[i] === t) m.Sf[i] = t.cg;
        else
          for (i = m.Sf[i]; i;) {
            if (i.cg === t) {
              i.cg = t.cg;
              break;
            }
            i = i.cg;
          }
      }
      function Xo(t, i, a, c, u, b) {
        var T = i;
        if (
          (t &&
            ((t = typeof t == "string" ? t : sr(t)),
            (T = i ? Pn(t + "/" + i) : t)),
          (t = Z(c, u)),
          (T = m.create(T, t)),
          a)
        ) {
          if (typeof a == "string") {
            for (i = Array(a.length), c = 0, u = a.length; c < u; ++c)
              i[c] = a.charCodeAt(c);
            a = i;
          }
          (m.chmod(T, t | 146),
            (i = m.open(T, 577)),
            m.write(i, a, 0, a.length, 0, b),
            m.close(i),
            m.chmod(T, t));
        }
      }
      function $e(t, i = {}) {
        if (!t) throw new m.Ef(44);
        (i.gg ?? (i.gg = !0), t.charAt(0) === "/" || (t = m.cwd() + "/" + t));
        var a = 0;
        e: for (; 40 > a; a++) {
          t = t.split("/").filter((U) => !!U);
          for (var c = m.root, u = "/", b = 0; b < t.length; b++) {
            var T = b === t.length - 1;
            if (T && i.parent) break;
            if (t[b] !== ".")
              if (t[b] === "..")
                if (((u = Hn(u)), m.tg(c))) {
                  ((t = u + "/" + t.slice(b + 1).join("/")), a--);
                  continue e;
                } else c = c.parent;
              else {
                u = Pn(u + "/" + t[b]);
                try {
                  c = gn(c, t[b]);
                } catch (U) {
                  if (U?.Lf === 44 && T && i.uh) return { path: u };
                  throw U;
                }
                if (
                  (!c.Qf || (T && !i.gg) || (c = c.Qf.root),
                  (c.mode & 61440) === 40960 && (!T || i.Of))
                ) {
                  if (!c.Ff.readlink) throw new m.Ef(52);
                  ((c = c.Ff.readlink(c)),
                    c.charAt(0) === "/" || (c = Hn(u) + "/" + c),
                    (t = c + "/" + t.slice(b + 1).join("/")));
                  continue e;
                }
              }
          }
          return { path: u, node: c };
        }
        throw new m.Ef(32);
      }
      function sr(t) {
        for (var i; ;) {
          if (m.tg(t))
            return (
              (t = t.Kf.Hg),
              i ? (t[t.length - 1] !== "/" ? `${t}/${i}` : t + i) : t
            );
          ((i = i ? `${t.name}/${i}` : t.name), (t = t.parent));
        }
      }
      function Yo(t, i) {
        for (var a = 0, c = 0; c < i.length; c++)
          a = ((a << 5) - a + i.charCodeAt(c)) | 0;
        return ((t + a) >>> 0) % m.Sf.length;
      }
      function Bi(t) {
        var i = Yo(t.parent.id, t.name);
        ((t.cg = m.Sf[i]), (m.Sf[i] = t));
      }
      function Ci(t) {
        var i = ["r", "w", "rw"][t & 3];
        return (t & 512 && (i += "w"), i);
      }
      function Wn(t, i) {
        if (m.Gg) return 0;
        if (!i.includes("r") || t.mode & 292) {
          if (
            (i.includes("w") && !(t.mode & 146)) ||
            (i.includes("x") && !(t.mode & 73))
          )
            return 2;
        } else return 2;
        return 0;
      }
      function Ko(t, i) {
        if (!st(t.mode)) return 54;
        try {
          return (gn(t, i), 20);
        } catch {}
        return Wn(t, "wx");
      }
      function ho(t, i, a) {
        try {
          var c = gn(t, i);
        } catch (u) {
          return u.Lf;
        }
        if ((t = Wn(t, "wx"))) return t;
        if (a) {
          if (!st(c.mode)) return 54;
          if (m.tg(c) || sr(c) === m.cwd()) return 10;
        } else if (st(c.mode)) return 31;
        return 0;
      }
      function Nr(t, i) {
        if (!t) throw new m.Ef(i);
        return t;
      }
      function gt(t) {
        if (((t = m.Tg(t)), !t)) throw new m.Ef(8);
        return t;
      }
      function Gi(t, i = -1) {
        if (((t = Object.assign(new m.Mg(), t)), i == -1))
          e: {
            for (i = 0; i <= m.Og; i++) if (!m.streams[i]) break e;
            throw new m.Ef(33);
          }
        return ((t.fd = i), (m.streams[i] = t));
      }
      function Bd(t, i = -1) {
        return ((t = Gi(t, i)), t.Gf?.Hh?.(t), t);
      }
      function mo(t, i, a) {
        var c = t?.Gf.Rf;
        ((t = c ? t : i), (c ??= i.Ff.Rf), Nr(c, 63), c(t, a));
      }
      function Hi(t) {
        var i = [];
        for (t = [t]; t.length;) {
          var a = t.pop();
          (i.push(a), t.push(...a.fg));
        }
        return i;
      }
      function Ui(t) {
        var i = {
          zh: 4096,
          Kh: 4096,
          blocks: 1e6,
          yh: 5e5,
          xh: 5e5,
          files: m.vg,
          Ih: m.vg - 1,
          Lh: 42,
          flags: 2,
          Qh: 255,
        };
        return (t.Ff.Jg && Object.assign(i, t.Ff.Jg(t.Kf.vh.root)), i);
      }
      function go(t, i, a) {
        return (typeof a > "u" && ((a = i), (i = 438)), m.Wf(t, i | 8192, a));
      }
      function Wi(t, i, a, c) {
        mo(t, i, {
          mode: (a & 4095) | (i.mode & -4096),
          ctime: Date.now(),
          Eg: c,
        });
      }
      function $i(t, i, a) {
        if (st(i.mode)) throw new m.Ef(31);
        if (!m.isFile(i.mode)) throw new m.Ef(28);
        var c = Wn(i, "w");
        if (c) throw new m.Ef(c);
        mo(t, i, { size: a, timestamp: Date.now() });
      }
      function zi(t, i) {
        for (
          t = typeof t == "string" ? t : sr(t), i = i.split("/").reverse();
          i.length;
        ) {
          var a = i.pop();
          if (a) {
            var c = Pn(t + "/" + a);
            try {
              m.mkdir(c);
            } catch (u) {
              if (u.Lf != 20) throw u;
            }
            t = c;
          }
        }
        return c;
      }
      function Cd(t, i, a, c) {
        return (
          (t = typeof t == "string" ? t : sr(t)),
          (i = Pn(t + "/" + i)),
          m.create(i, Z(a, c))
        );
      }
      function Qo(t) {
        if (!(t.sh || t.th || t.link || t.Hf))
          if (typeof XMLHttpRequest < "u")
            be(
              "Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.",
            );
          else
            try {
              t.Hf = I(t.url);
            } catch {
              throw new m.Ef(29);
            }
      }
      function Gd(t, i, a, c, u) {
        function b(ce, De, Je, pt, jn) {
          if (((ce = ce.node.Hf), jn >= ce.length)) return 0;
          if (((pt = Math.min(ce.length - jn, pt)), ce.slice))
            for (var tt = 0; tt < pt; tt++) De[Je + tt] = ce[jn + tt];
          else for (tt = 0; tt < pt; tt++) De[Je + tt] = ce.get(jn + tt);
          return pt;
        }
        class T {
          kg = !1;
          Uf = [];
          jg = void 0;
          yg = 0;
          xg = 0;
          get(De) {
            if (!(De > this.length - 1 || 0 > De)) {
              var Je = De % this.chunkSize;
              return this.jg((De / this.chunkSize) | 0)[Je];
            }
          }
          Ng(De) {
            this.jg = De;
          }
          zg() {
            var De = new XMLHttpRequest();
            (De.open("HEAD", a, !1),
              De.send(null),
              (200 <= De.status && 300 > De.status) ||
                De.status === 304 ||
                be("Couldn't load " + a + ". Status: " + De.status));
            var Je = Number(De.getResponseHeader("Content-length")),
              pt,
              jn =
                (pt = De.getResponseHeader("Accept-Ranges")) && pt === "bytes";
            De =
              (pt = De.getResponseHeader("Content-Encoding")) && pt === "gzip";
            var tt = 1048576;
            jn || (tt = Je);
            var Br = this;
            (Br.Ng((pr) => {
              var Cr = pr * tt,
                cr = (pr + 1) * tt - 1;
              if (((cr = Math.min(cr, Je - 1)), typeof Br.Uf[pr] > "u")) {
                var eu = Br.Uf;
                (Cr > cr &&
                  be(
                    "invalid range (" +
                      Cr +
                      ", " +
                      cr +
                      ") or no bytes requested!",
                  ),
                  cr > Je - 1 &&
                    be("only " + Je + " bytes available! programmer error!"));
                var It = new XMLHttpRequest();
                (It.open("GET", a, !1),
                  Je !== tt &&
                    It.setRequestHeader("Range", "bytes=" + Cr + "-" + cr),
                  (It.responseType = "arraybuffer"),
                  It.overrideMimeType &&
                    It.overrideMimeType("text/plain; charset=x-user-defined"),
                  It.send(null),
                  (200 <= It.status && 300 > It.status) ||
                    It.status === 304 ||
                    be("Couldn't load " + a + ". Status: " + It.status),
                  (Cr =
                    It.response !== void 0
                      ? new Uint8Array(It.response || [])
                      : s(It.responseText || "", !0)),
                  (eu[pr] = Cr));
              }
              return (typeof Br.Uf[pr] > "u" && be("doXHR failed!"), Br.Uf[pr]);
            }),
              (De || !Je) &&
                ((tt = Je = 1),
                (tt = Je = this.jg(0).length),
                N(
                  "LazyFiles on gzip forces download of the whole file when length is accessed",
                )),
              (this.yg = Je),
              (this.xg = tt),
              (this.kg = !0));
          }
          get length() {
            return (this.kg || this.zg(), this.yg);
          }
          get chunkSize() {
            return (this.kg || this.zg(), this.xg);
          }
        }
        if (typeof XMLHttpRequest < "u") {
          p ||
            be(
              "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc",
            );
          var U = new T(),
            Y = void 0;
        } else ((Y = a), (U = void 0));
        var X = Cd(t, i, c, u);
        (U ? (X.Hf = U) : Y && ((X.Hf = null), (X.url = Y)),
          Object.defineProperties(X, {
            Mf: {
              get: function () {
                return this.Hf.length;
              },
            },
          }));
        var we = {};
        return (
          Object.keys(X.Gf).forEach((ce) => {
            var De = X.Gf[ce];
            we[ce] = (...Je) => (Qo(X), De(...Je));
          }),
          (we.read = (ce, De, Je, pt, jn) => (Qo(X), b(ce, De, Je, pt, jn))),
          (we.bg = (ce, De, Je) => {
            Qo(X);
            var pt = B(De);
            if (!pt) throw new m.Ef(48);
            return (b(ce, A, pt, De, Je), { Df: pt, Ag: !0 });
          }),
          (X.Gf = we),
          X
        );
      }
      var m = {
        root: null,
        fg: [],
        Dg: {},
        streams: [],
        vg: 1,
        Sf: null,
        Cg: "/",
        rg: !1,
        Gg: !0,
        Rg: null,
        ig: 0,
        Ig: {},
        Ef: class {
          name = "ErrnoError";
          constructor(t) {
            this.Lf = t;
          }
        },
        Mg: class {
          Uf = {};
          node = null;
          get object() {
            return this.node;
          }
          set object(t) {
            this.node = t;
          }
          get flags() {
            return this.Uf.flags;
          }
          set flags(t) {
            this.Uf.flags = t;
          }
          get position() {
            return this.Uf.position;
          }
          set position(t) {
            this.Uf.position = t;
          }
        },
        Lg: class {
          Ff = {};
          Gf = {};
          Qf = null;
          constructor(t, i, a, c) {
            ((t ||= this),
              (this.parent = t),
              (this.Kf = t.Kf),
              (this.id = m.vg++),
              (this.name = i),
              (this.mode = a),
              (this.rdev = c),
              (this.atime = this.mtime = this.ctime = Date.now()));
          }
          get read() {
            return (this.mode & 365) === 365;
          }
          set read(t) {
            t ? (this.mode |= 365) : (this.mode &= -366);
          }
          get write() {
            return (this.mode & 146) === 146;
          }
          set write(t) {
            t ? (this.mode |= 146) : (this.mode &= -147);
          }
          get th() {
            return st(this.mode);
          }
          get sh() {
            return (this.mode & 61440) === 8192;
          }
        },
        createNode(t, i, a, c) {
          return ((t = new m.Lg(t, i, a, c)), Bi(t), t);
        },
        tg(t) {
          return t === t.parent;
        },
        isFile(t) {
          return (t & 61440) === 32768;
        },
        isFIFO(t) {
          return (t & 61440) === 4096;
        },
        isSocket(t) {
          return (t & 49152) === 49152;
        },
        Og: 4096,
        Tg: (t) => m.streams[t],
        Pg: {
          open(t) {
            ((t.Gf = m.Sg(t.node.rdev).Gf), t.Gf.open?.(t));
          },
          Nf() {
            throw new m.Ef(70);
          },
        },
        ug: (t) => t >> 8,
        Oh: (t) => t & 255,
        ag: (t, i) => (t << 8) | i,
        Sg: (t) => m.Dg[t],
        Kg(t, i) {
          function a(T) {
            return (m.ig--, i(T));
          }
          function c(T) {
            if (T) {
              if (!c.Qg) return ((c.Qg = !0), a(T));
            } else ++b >= u.length && a(null);
          }
          (typeof t == "function" && ((i = t), (t = !1)),
            m.ig++,
            1 < m.ig &&
              L(
                `warning: ${m.ig} FS.syncfs operations in flight at once, probably just doing extra work`,
              ));
          var u = Hi(m.root.Kf),
            b = 0;
          u.forEach((T) => {
            if (!T.type.Kg) return c(null);
            T.type.Kg(T, t, c);
          });
        },
        Kf(t, i, a) {
          var c = a === "/";
          if (c && m.root) throw new m.Ef(10);
          if (!c && a) {
            var u = $e(a, { gg: !1 });
            if (((a = u.path), (u = u.node), u.Qf)) throw new m.Ef(10);
            if (!st(u.mode)) throw new m.Ef(54);
          }
          return (
            (i = { type: t, vh: i, Hg: a, fg: [] }),
            (t = t.Kf(i)),
            (t.Kf = i),
            (i.root = t),
            c ? (m.root = t) : u && ((u.Qf = i), u.Kf && u.Kf.fg.push(i)),
            t
          );
        },
        Uh(t) {
          if (((t = $e(t, { gg: !1 })), !t.node.Qf)) throw new m.Ef(28);
          t = t.node;
          var i = t.Qf,
            a = Hi(i);
          (Object.keys(m.Sf).forEach((c) => {
            for (c = m.Sf[c]; c;) {
              var u = c.cg;
              (a.includes(c.Kf) && jr(c), (c = u));
            }
          }),
            (t.Qf = null),
            t.Kf.fg.splice(t.Kf.fg.indexOf(i), 1));
        },
        lookup(t, i) {
          return t.Ff.lookup(t, i);
        },
        Wf(t, i, a) {
          var c = $e(t, { parent: !0 }).node;
          if (((t = Qt(t)), !t)) throw new m.Ef(28);
          if (t === "." || t === "..") throw new m.Ef(20);
          var u = Ko(c, t);
          if (u) throw new m.Ef(u);
          if (!c.Ff.Wf) throw new m.Ef(63);
          return c.Ff.Wf(c, t, i, a);
        },
        Jg(t) {
          return Ui($e(t, { Of: !0 }).node);
        },
        Th(t) {
          return Ui(t.node);
        },
        create(t, i = 438) {
          return m.Wf(t, (i & 4095) | 32768, 0);
        },
        mkdir(t, i = 511) {
          return m.Wf(t, (i & 1023) | 16384, 0);
        },
        Ph(t, i) {
          var a = t.split("/"),
            c = "",
            u;
          for (u of a)
            if (u) {
              ((c || t.charAt(0) === "/") && (c += "/"), (c += u));
              try {
                m.mkdir(c, i);
              } catch (b) {
                if (b.Lf != 20) throw b;
              }
            }
        },
        symlink(t, i) {
          if (!ar(t)) throw new m.Ef(44);
          var a = $e(i, { parent: !0 }).node;
          if (!a) throw new m.Ef(44);
          i = Qt(i);
          var c = Ko(a, i);
          if (c) throw new m.Ef(c);
          if (!a.Ff.symlink) throw new m.Ef(63);
          return a.Ff.symlink(a, i, t);
        },
        rename(t, i) {
          var a = Hn(t),
            c = Hn(i),
            u = Qt(t),
            b = Qt(i),
            T = $e(t, { parent: !0 }),
            U = T.node;
          if (((T = $e(i, { parent: !0 })), (T = T.node), !U || !T))
            throw new m.Ef(44);
          if (U.Kf !== T.Kf) throw new m.Ef(75);
          var Y = gn(U, u);
          if (((t = co(t, c)), t.charAt(0) !== ".")) throw new m.Ef(28);
          if (((t = co(i, a)), t.charAt(0) !== ".")) throw new m.Ef(55);
          try {
            var X = gn(T, b);
          } catch {}
          if (Y !== X) {
            if (((i = st(Y.mode)), (u = ho(U, u, i)))) throw new m.Ef(u);
            if ((u = X ? ho(T, b, i) : Ko(T, b))) throw new m.Ef(u);
            if (!U.Ff.rename) throw new m.Ef(63);
            if (Y.Qf || (X && X.Qf)) throw new m.Ef(10);
            if (T !== U && (u = Wn(U, "w"))) throw new m.Ef(u);
            jr(Y);
            try {
              (U.Ff.rename(Y, T, b), (Y.parent = T));
            } catch (we) {
              throw we;
            } finally {
              Bi(Y);
            }
          }
        },
        rmdir(t) {
          var i = $e(t, { parent: !0 }).node;
          t = Qt(t);
          var a = gn(i, t),
            c = ho(i, t, !0);
          if (c) throw new m.Ef(c);
          if (!i.Ff.rmdir) throw new m.Ef(63);
          if (a.Qf) throw new m.Ef(10);
          (i.Ff.rmdir(i, t), jr(a));
        },
        readdir(t) {
          return ((t = $e(t, { Of: !0 }).node), Nr(t.Ff.readdir, 54)(t));
        },
        unlink(t) {
          var i = $e(t, { parent: !0 }).node;
          if (!i) throw new m.Ef(44);
          t = Qt(t);
          var a = gn(i, t),
            c = ho(i, t, !1);
          if (c) throw new m.Ef(c);
          if (!i.Ff.unlink) throw new m.Ef(63);
          if (a.Qf) throw new m.Ef(10);
          (i.Ff.unlink(i, t), jr(a));
        },
        readlink(t) {
          if (((t = $e(t).node), !t)) throw new m.Ef(44);
          if (!t.Ff.readlink) throw new m.Ef(28);
          return t.Ff.readlink(t);
        },
        stat(t, i) {
          return ((t = $e(t, { Of: !i }).node), Nr(t.Ff.Pf, 63)(t));
        },
        fstat(t) {
          var i = gt(t);
          t = i.node;
          var a = i.Gf.Pf;
          return ((i = a ? i : t), (a ??= t.Ff.Pf), Nr(a, 63), a(i));
        },
        lstat(t) {
          return m.stat(t, !0);
        },
        chmod(t, i, a) {
          ((t = typeof t == "string" ? $e(t, { Of: !a }).node : t),
            Wi(null, t, i, a));
        },
        lchmod(t, i) {
          m.chmod(t, i, !0);
        },
        fchmod(t, i) {
          ((t = gt(t)), Wi(t, t.node, i, !1));
        },
        chown(t, i, a, c) {
          ((t = typeof t == "string" ? $e(t, { Of: !c }).node : t),
            mo(null, t, { timestamp: Date.now(), Eg: c }));
        },
        lchown(t, i, a) {
          m.chown(t, i, a, !0);
        },
        fchown(t) {
          ((t = gt(t)), mo(t, t.node, { timestamp: Date.now(), Eg: !1 }));
        },
        truncate(t, i) {
          if (0 > i) throw new m.Ef(28);
          ((t = typeof t == "string" ? $e(t, { Of: !0 }).node : t),
            $i(null, t, i));
        },
        Mh(t, i) {
          if (((t = gt(t)), 0 > i || (t.flags & 2097155) === 0))
            throw new m.Ef(28);
          $i(t, t.node, i);
        },
        Vh(t, i, a) {
          ((t = $e(t, { Of: !0 }).node),
            Nr(t.Ff.Rf, 63)(t, { atime: i, mtime: a }));
        },
        open(t, i, a = 438) {
          if (t === "") throw new m.Ef(44);
          if (typeof i == "string") {
            var c = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[
              i
            ];
            if (typeof c > "u") throw Error(`Unknown file open mode: ${i}`);
            i = c;
          }
          if (((a = i & 64 ? (a & 4095) | 32768 : 0), typeof t == "object"))
            c = t;
          else {
            var u = t.endsWith("/");
            ((t = $e(t, { Of: !(i & 131072), uh: !0 })),
              (c = t.node),
              (t = t.path));
          }
          var b = !1;
          if (i & 64)
            if (c) {
              if (i & 128) throw new m.Ef(20);
            } else {
              if (u) throw new m.Ef(31);
              ((c = m.Wf(t, a | 511, 0)), (b = !0));
            }
          if (!c) throw new m.Ef(44);
          if (
            ((c.mode & 61440) === 8192 && (i &= -513), i & 65536 && !st(c.mode))
          )
            throw new m.Ef(54);
          if (
            !b &&
            (u = c
              ? (c.mode & 61440) === 40960
                ? 32
                : st(c.mode) && (Ci(i) !== "r" || i & 576)
                  ? 31
                  : Wn(c, Ci(i))
              : 44)
          )
            throw new m.Ef(u);
          return (
            i & 512 && !b && m.truncate(c, 0),
            (i &= -131713),
            (u = Gi({
              node: c,
              path: sr(c),
              flags: i,
              seekable: !0,
              position: 0,
              Gf: c.Gf,
              wh: [],
              error: !1,
            })),
            u.Gf.open && u.Gf.open(u),
            b && m.chmod(c, a & 511),
            !e.logReadFiles || i & 1 || t in m.Ig || (m.Ig[t] = 1),
            u
          );
        },
        close(t) {
          if (t.fd === null) throw new m.Ef(8);
          t.qg && (t.qg = null);
          try {
            t.Gf.close && t.Gf.close(t);
          } catch (i) {
            throw i;
          } finally {
            m.streams[t.fd] = null;
          }
          t.fd = null;
        },
        Nf(t, i, a) {
          if (t.fd === null) throw new m.Ef(8);
          if (!t.seekable || !t.Gf.Nf) throw new m.Ef(70);
          if (a != 0 && a != 1 && a != 2) throw new m.Ef(28);
          return ((t.position = t.Gf.Nf(t, i, a)), (t.wh = []), t.position);
        },
        read(t, i, a, c, u) {
          if (0 > c || 0 > u) throw new m.Ef(28);
          if (t.fd === null) throw new m.Ef(8);
          if ((t.flags & 2097155) === 1) throw new m.Ef(8);
          if (st(t.node.mode)) throw new m.Ef(31);
          if (!t.Gf.read) throw new m.Ef(28);
          var b = typeof u < "u";
          if (!b) u = t.position;
          else if (!t.seekable) throw new m.Ef(70);
          return ((i = t.Gf.read(t, i, a, c, u)), b || (t.position += i), i);
        },
        write(t, i, a, c, u, b) {
          if (0 > c || 0 > u) throw new m.Ef(28);
          if (t.fd === null) throw new m.Ef(8);
          if ((t.flags & 2097155) === 0) throw new m.Ef(8);
          if (st(t.node.mode)) throw new m.Ef(31);
          if (!t.Gf.write) throw new m.Ef(28);
          t.seekable && t.flags & 1024 && m.Nf(t, 0, 2);
          var T = typeof u < "u";
          if (!T) u = t.position;
          else if (!t.seekable) throw new m.Ef(70);
          return (
            (i = t.Gf.write(t, i, a, c, u, b)),
            T || (t.position += i),
            i
          );
        },
        bg(t, i, a, c, u) {
          if ((c & 2) !== 0 && (u & 2) === 0 && (t.flags & 2097155) !== 2)
            throw new m.Ef(2);
          if ((t.flags & 2097155) === 1) throw new m.Ef(2);
          if (!t.Gf.bg) throw new m.Ef(43);
          if (!i) throw new m.Ef(28);
          return t.Gf.bg(t, i, a, c, u);
        },
        eg(t, i, a, c, u) {
          return t.Gf.eg ? t.Gf.eg(t, i, a, c, u) : 0;
        },
        sg(t, i, a) {
          if (!t.Gf.sg) throw new m.Ef(59);
          return t.Gf.sg(t, i, a);
        },
        readFile(t, i = {}) {
          ((i.flags = i.flags || 0),
            (i.encoding = i.encoding || "binary"),
            i.encoding !== "utf8" &&
              i.encoding !== "binary" &&
              be(`Invalid encoding type "${i.encoding}"`));
          var a = m.open(t, i.flags);
          t = m.stat(t).size;
          var c = new Uint8Array(t);
          return (
            m.read(a, c, 0, t, 0),
            i.encoding === "utf8" && (c = Se(c)),
            m.close(a),
            c
          );
        },
        writeFile(t, i, a = {}) {
          ((a.flags = a.flags || 577),
            (t = m.open(t, a.flags, a.mode)),
            typeof i == "string" && (i = new Uint8Array(s(i, !0))),
            ArrayBuffer.isView(i)
              ? m.write(t, i, 0, i.byteLength, void 0, a.Fh)
              : be("Unsupported data type"),
            m.close(t));
        },
        cwd: () => m.Cg,
        chdir(t) {
          if (((t = $e(t, { Of: !0 })), t.node === null)) throw new m.Ef(44);
          if (!st(t.node.mode)) throw new m.Ef(54);
          var i = Wn(t.node, "x");
          if (i) throw new m.Ef(i);
          m.Cg = t.path;
        },
        hg(t, i, a) {
          ((m.rg = !0),
            (t ??= e.stdin),
            (i ??= e.stdout),
            (a ??= e.stderr),
            t ? m.Yf("/dev", "stdin", t) : m.symlink("/dev/tty", "/dev/stdin"),
            i
              ? m.Yf("/dev", "stdout", null, i)
              : m.symlink("/dev/tty", "/dev/stdout"),
            a
              ? m.Yf("/dev", "stderr", null, a)
              : m.symlink("/dev/tty1", "/dev/stderr"),
            m.open("/dev/stdin", 0),
            m.open("/dev/stdout", 1),
            m.open("/dev/stderr", 1));
        },
        Sh() {
          m.rg = !1;
          for (var t of m.streams) t && m.close(t);
        },
        Jh(t, i) {
          try {
            var a = $e(t, { Of: !i });
            t = a.path;
          } catch {}
          var c = !1,
            u = null;
          try {
            ((a = $e(t, { parent: !0 })),
              Qt(t),
              (a = $e(t, { Of: !i })),
              (c = !0),
              (u = a.node));
          } catch {}
          return c ? u : null;
        },
        Yf(t, i, a, c) {
          ((t = Un(typeof t == "string" ? t : sr(t), i)), (i = Z(!!a, !!c)));
          var u;
          return (
            (u = m.Yf).ug ?? (u.ug = 64),
            (u = m.ag(m.Yf.ug++, 0)),
            _r(u, {
              open(b) {
                b.seekable = !1;
              },
              close() {
                c?.buffer?.length && c(10);
              },
              read(b, T, U, Y) {
                for (var X = 0, we = 0; we < Y; we++) {
                  try {
                    var ce = a();
                  } catch {
                    throw new m.Ef(29);
                  }
                  if (ce === void 0 && X === 0) throw new m.Ef(6);
                  if (ce == null) break;
                  (X++, (T[U + we] = ce));
                }
                return (X && (b.node.atime = Date.now()), X);
              },
              write(b, T, U, Y) {
                for (var X = 0; X < Y; X++)
                  try {
                    c(T[U + X]);
                  } catch {
                    throw new m.Ef(29);
                  }
                return (Y && (b.node.mtime = b.node.ctime = Date.now()), X);
              },
            }),
            go(t, i, u)
          );
        },
      };
      function Zo(t, i, a) {
        if (i.charAt(0) === "/") return i;
        if (((t = t === -100 ? m.cwd() : gt(t).path), i.length == 0)) {
          if (!a) throw new m.Ef(44);
          return t;
        }
        return t + "/" + i;
      }
      function Vi(t, i) {
        (($[t >> 2] = i.dev),
          ($[(t + 4) >> 2] = i.mode),
          ($[(t + 8) >> 2] = i.nlink),
          ($[(t + 12) >> 2] = i.uid),
          ($[(t + 16) >> 2] = i.gid),
          ($[(t + 20) >> 2] = i.rdev),
          (Ge[(t + 24) >> 3] = BigInt(i.size)),
          (v[(t + 32) >> 2] = 4096),
          (v[(t + 36) >> 2] = i.blocks));
        var a = i.atime.getTime(),
          c = i.mtime.getTime(),
          u = i.ctime.getTime();
        return (
          (Ge[(t + 40) >> 3] = BigInt(Math.floor(a / 1e3))),
          ($[(t + 48) >> 2] = (a % 1e3) * 1e6),
          (Ge[(t + 56) >> 3] = BigInt(Math.floor(c / 1e3))),
          ($[(t + 64) >> 2] = (c % 1e3) * 1e6),
          (Ge[(t + 72) >> 3] = BigInt(Math.floor(u / 1e3))),
          ($[(t + 80) >> 2] = (u % 1e3) * 1e6),
          (Ge[(t + 88) >> 3] = BigInt(i.ino)),
          0
        );
      }
      var Fr = void 0,
        Ji = (t) => t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0),
        qi = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335],
        Xi = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334],
        ei = [],
        ti = {},
        Yi = () => {
          if (!ni) {
            var t = {
                USER: "web_user",
                LOGNAME: "web_user",
                PATH: "/",
                PWD: "/",
                HOME: "/home/web_user",
                LANG:
                  (
                    (typeof navigator == "object" && navigator.language) ||
                    "C"
                  ).replace("-", "_") + ".UTF-8",
                _: l || "./this.program",
              },
              i;
            for (i in ti) ti[i] === void 0 ? delete t[i] : (t[i] = ti[i]);
            var a = [];
            for (i in t) a.push(`${i}=${t[i]}`);
            ni = a;
          }
          return ni;
        },
        ni,
        Ki = [],
        Qi,
        Zt = (t) => {
          var i = Ki[t];
          return (i || (Ki[t] = i = Qi.get(t)), i);
        };
      if (
        ((m.Gh = (t, i, a, c, u, b, T, U, Y, X) => {
          Mr(t, i, a, c, u, U, Y, X).then(b).catch(T);
        }),
        (m.Rh = Mr),
        (m.Sf = Array(4096)),
        m.Kf(k, {}, "/"),
        m.mkdir("/tmp"),
        m.mkdir("/home"),
        m.mkdir("/home/web_user"),
        (function () {
          (m.mkdir("/dev"),
            _r(m.ag(1, 3), {
              read: () => 0,
              write: (c, u, b, T) => T,
              Nf: () => 0,
            }),
            go("/dev/null", m.ag(1, 3)),
            y(m.ag(5, 0), S),
            y(m.ag(6, 0), M),
            go("/dev/tty", m.ag(5, 0)),
            go("/dev/tty1", m.ag(6, 0)));
          var t = new Uint8Array(1024),
            i = 0,
            a = () => (i === 0 && (po(t), (i = t.byteLength)), t[--i]);
          (m.Yf("/dev", "random", a),
            m.Yf("/dev", "urandom", a),
            m.mkdir("/dev/shm"),
            m.mkdir("/dev/shm/tmp"));
        })(),
        (function () {
          m.mkdir("/proc");
          var t = m.mkdir("/proc/self");
          (m.mkdir("/proc/self/fd"),
            m.Kf(
              {
                Kf() {
                  var i = m.createNode(t, "fd", 16895, 73);
                  return (
                    (i.Gf = { Nf: k.Gf.Nf }),
                    (i.Ff = {
                      lookup(a, c) {
                        a = +c;
                        var u = gt(a);
                        return (
                          (a = {
                            parent: null,
                            Kf: { Hg: "fake" },
                            Ff: { readlink: () => u.path },
                            id: a + 1,
                          }),
                          (a.parent = a)
                        );
                      },
                      readdir() {
                        return Array.from(m.streams.entries())
                          .filter(([, a]) => a)
                          .map(([a]) => a.toString());
                      },
                    }),
                    i
                  );
                },
              },
              {},
              "/proc/self/fd",
            ));
        })(),
        (m.Rg = { MEMFS: k }),
        e.noExitRuntime && (_o = e.noExitRuntime),
        e.preloadPlugins && (Lr = e.preloadPlugins),
        e.print && (N = e.print),
        e.printErr && (L = e.printErr),
        e.wasmBinary && (R = e.wasmBinary),
        e.thisProgram && (l = e.thisProgram),
        e.preInit)
      )
        for (
          typeof e.preInit == "function" && (e.preInit = [e.preInit]);
          0 < e.preInit.length;
        )
          e.preInit.shift()();
      ((e.addRunDependency = Ar),
        (e.removeRunDependency = je),
        (e.setValue = Pr),
        (e.getValue = ln),
        (e.FS_preloadFile = Mr),
        (e.FS_unlink = (...t) => m.unlink(...t)),
        (e.FS_createPath = (...t) => zi(...t)),
        (e.FS_createDevice = (...t) => m.Yf(...t)),
        (e.FS = m),
        (e.FS_createDataFile = (...t) => Xo(...t)),
        (e.FS_createLazyFile = (...t) => Gd(...t)));
      var Hd = {
          408524: (t) => {
            e.TesseractProgress && e.TesseractProgress(t);
          },
          408593: (t) => {
            e.TesseractProgress && e.TesseractProgress(t);
          },
        },
        Zi,
        ea,
        ta,
        na,
        ra,
        oa,
        ia,
        aa,
        _a,
        sa,
        fa,
        pa,
        ca,
        da,
        ua,
        la,
        ha,
        ma,
        ga,
        ba,
        ya,
        wa,
        Da,
        xa,
        Ta,
        Ia,
        va,
        Ea,
        Pa,
        Sa,
        Oa,
        ka,
        Ra,
        Aa,
        La,
        Ma,
        ja,
        Na,
        Fa,
        Ba,
        Ca,
        Ga,
        Ha,
        Ua,
        Wa,
        $a,
        za,
        Va,
        Ja,
        qa,
        Xa,
        Ya,
        Ka,
        Qa,
        Za,
        e_,
        t_,
        n_,
        r_,
        o_,
        i_,
        a_,
        __,
        s_,
        f_,
        p_,
        c_,
        d_,
        u_,
        l_,
        h_,
        m_,
        g_,
        b_,
        y_,
        w_,
        D_,
        x_,
        T_,
        I_,
        v_,
        E_,
        P_,
        S_,
        O_,
        k_,
        R_,
        A_,
        L_,
        M_,
        j_,
        N_,
        F_,
        B_,
        C_,
        G_,
        H_,
        U_,
        W_,
        $_,
        z_,
        V_,
        J_,
        q_,
        X_,
        Y_,
        K_,
        Q_,
        Z_,
        es,
        ts,
        ns,
        rs,
        os,
        is,
        as,
        _s,
        ss,
        fs,
        ps,
        cs,
        ds,
        us,
        ls,
        hs,
        ms,
        gs,
        bs,
        ys,
        ws,
        Ds,
        xs,
        Ts,
        Is,
        vs,
        Es,
        Ps,
        Ss,
        Os,
        ks,
        Rs,
        As,
        Ls,
        Ms,
        js,
        Ns,
        Fs,
        Bs,
        Cs,
        Gs,
        Hs,
        Us,
        Ws,
        $s,
        zs,
        Vs,
        Js,
        qs,
        Xs,
        Ys,
        Ks,
        Qs,
        Zs,
        ef,
        tf,
        nf,
        rf,
        of,
        af,
        ri,
        _f,
        sf,
        ff,
        pf,
        cf,
        df,
        uf,
        lf,
        hf,
        mf,
        gf,
        bf,
        yf,
        wf,
        Df,
        xf,
        Tf,
        If,
        vf,
        Ef,
        Pf,
        Sf,
        Of,
        kf,
        Rf,
        Af,
        Lf,
        Mf,
        jf,
        Nf,
        Ff,
        Bf,
        Cf,
        Gf,
        Hf,
        Uf,
        Wf,
        $f,
        zf,
        Vf,
        Jf,
        qf,
        Xf,
        Yf,
        Kf,
        Qf,
        Zf,
        ep,
        tp,
        np,
        rp,
        op,
        ip,
        ap,
        _p,
        sp,
        fp,
        pp,
        cp,
        dp,
        up,
        lp,
        hp,
        mp,
        gp,
        bp,
        yp,
        wp,
        Dp,
        xp,
        Tp,
        Ip,
        vp,
        Ep,
        Pp,
        Sp,
        Op,
        kp,
        Rp,
        Ap,
        Lp,
        Mp,
        jp,
        Np,
        Fp,
        Bp,
        Cp,
        Gp,
        Hp,
        Up,
        Wp,
        $p,
        zp,
        Vp,
        Jp,
        qp,
        Xp,
        Yp,
        Kp,
        Qp,
        Zp,
        ec,
        tc,
        nc,
        rc,
        oc,
        ic,
        ac,
        _c,
        sc,
        fc,
        pc,
        cc,
        dc,
        uc,
        lc,
        hc,
        mc,
        gc,
        bc,
        yc,
        wc,
        bn,
        oi,
        Dc,
        Lt,
        Mt,
        jt,
        Ud = {
          P: function () {
            be("missing function: _ZN9tesseract11TessBaseAPI10GetOsdTextEi");
          },
          S: function () {
            be(
              "missing function: _ZN9tesseract11TessBaseAPI23ClearAdaptiveClassifierEv",
            );
          },
          J: function () {
            be(
              "missing function: _ZN9tesseract11TessBaseAPI8DetectOSEPNS_9OSResultsE",
            );
          },
          y: function () {
            be("missing function: _ZNK9tesseract9OSResults12print_scoresEv");
          },
          a: (t, i, a, c) =>
            be(
              `Assertion failed: ${t ? Se(C, t) : ""}, at: ` +
                [
                  i ? (i ? Se(C, i) : "") : "unknown filename",
                  a,
                  c ? (c ? Se(C, c) : "") : "unknown function",
                ],
            ),
          k: (t, i, a) => {
            throw (new ir(t).hg(i, a), (hn = t), so++, hn);
          },
          p: function (t, i, a) {
            Fr = a;
            try {
              var c = gt(t);
              switch (i) {
                case 0:
                  var u = Tt();
                  if (0 > u) break;
                  for (; m.streams[u];) u++;
                  return Bd(c, u).fd;
                case 1:
                case 2:
                  return 0;
                case 3:
                  return c.flags;
                case 4:
                  return ((u = Tt()), (c.flags |= u), 0);
                case 12:
                  return ((u = Tt()), (ae[(u + 0) >> 1] = 2), 0);
                case 13:
                case 14:
                  return 0;
              }
              return -28;
            } catch (b) {
              if (typeof m > "u" || b.name !== "ErrnoError") throw b;
              return -b.Lf;
            }
          },
          K: function (t, i) {
            try {
              return Vi(i, m.fstat(t));
            } catch (a) {
              if (typeof m > "u" || a.name !== "ErrnoError") throw a;
              return -a.Lf;
            }
          },
          H: function (t, i) {
            try {
              if (i === 0) return -28;
              var a = m.cwd(),
                c = Rr(a) + 1;
              return i < c ? -68 : (mn(a, C, t, i), c);
            } catch (u) {
              if (typeof m > "u" || u.name !== "ErrnoError") throw u;
              return -u.Lf;
            }
          },
          O: function (t, i, a) {
            Fr = a;
            try {
              var c = gt(t);
              switch (i) {
                case 21509:
                  return c.tty ? 0 : -59;
                case 21505:
                  if (!c.tty) return -59;
                  if (c.tty.Xf.ph) {
                    t = [
                      3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22,
                      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                    ];
                    var u = Tt();
                    ((v[u >> 2] = 25856),
                      (v[(u + 4) >> 2] = 5),
                      (v[(u + 8) >> 2] = 191),
                      (v[(u + 12) >> 2] = 35387));
                    for (var b = 0; 32 > b; b++) A[u + b + 17] = t[b] || 0;
                  }
                  return 0;
                case 21510:
                case 21511:
                case 21512:
                  return c.tty ? 0 : -59;
                case 21506:
                case 21507:
                case 21508:
                  if (!c.tty) return -59;
                  if (c.tty.Xf.qh)
                    for (u = Tt(), t = [], b = 0; 32 > b; b++)
                      t.push(A[u + b + 17]);
                  return 0;
                case 21519:
                  return c.tty ? ((u = Tt()), (v[u >> 2] = 0)) : -59;
                case 21520:
                  return c.tty ? -28 : -59;
                case 21537:
                case 21531:
                  return ((u = Tt()), m.sg(c, i, u));
                case 21523:
                  return c.tty
                    ? (c.tty.Xf.rh &&
                        ((b = [24, 80]),
                        (u = Tt()),
                        (ae[u >> 1] = b[0]),
                        (ae[(u + 2) >> 1] = b[1])),
                      0)
                    : -59;
                case 21524:
                  return c.tty ? 0 : -59;
                case 21515:
                  return c.tty ? 0 : -59;
                default:
                  return -28;
              }
            } catch (T) {
              if (typeof m > "u" || T.name !== "ErrnoError") throw T;
              return -T.Lf;
            }
          },
          I: function (t, i, a, c) {
            try {
              i = i ? Se(C, i) : "";
              var u = c & 256;
              return (
                (i = Zo(t, i, c & 4096)),
                Vi(a, u ? m.lstat(i) : m.stat(i))
              );
            } catch (b) {
              if (typeof m > "u" || b.name !== "ErrnoError") throw b;
              return -b.Lf;
            }
          },
          n: function (t, i, a, c) {
            Fr = c;
            try {
              ((i = i ? Se(C, i) : ""), (i = Zo(t, i)));
              var u = c ? Tt() : 0;
              return m.open(i, a, u).fd;
            } catch (b) {
              if (typeof m > "u" || b.name !== "ErrnoError") throw b;
              return -b.Lf;
            }
          },
          v: function (t) {
            try {
              return ((t = t ? Se(C, t) : ""), m.rmdir(t), 0);
            } catch (i) {
              if (typeof m > "u" || i.name !== "ErrnoError") throw i;
              return -i.Lf;
            }
          },
          w: function (t, i, a) {
            try {
              if (((i = i ? Se(C, i) : ""), (i = Zo(t, i)), a))
                if (a === 512) m.rmdir(i);
                else return -28;
              else m.unlink(i);
              return 0;
            } catch (c) {
              if (typeof m > "u" || c.name !== "ErrnoError") throw c;
              return -c.Lf;
            }
          },
          N: () => be(""),
          Q: (t) => {
            do {
              var i = $[t >> 2];
              t += 4;
              var a = $[t >> 2];
              t += 4;
              var c = $[t >> 2];
              ((t += 4),
                (i = i ? Se(C, i) : ""),
                zi("/", Hn(i)),
                Xo(i, null, A.subarray(c, c + a), !0, !0, !0));
            } while ($[t >> 2]);
          },
          t: () => {
            throw 1 / 0;
          },
          A: function (t, i) {
            ((t =
              -9007199254740992 > t || 9007199254740992 < t ? NaN : Number(t)),
              (t = new Date(1e3 * t)),
              (v[i >> 2] = t.getUTCSeconds()),
              (v[(i + 4) >> 2] = t.getUTCMinutes()),
              (v[(i + 8) >> 2] = t.getUTCHours()),
              (v[(i + 12) >> 2] = t.getUTCDate()),
              (v[(i + 16) >> 2] = t.getUTCMonth()),
              (v[(i + 20) >> 2] = t.getUTCFullYear() - 1900),
              (v[(i + 24) >> 2] = t.getUTCDay()),
              (v[(i + 28) >> 2] =
                ((t.getTime() -
                  Date.UTC(t.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) /
                  864e5) |
                0));
          },
          B: function (t, i) {
            ((t =
              -9007199254740992 > t || 9007199254740992 < t ? NaN : Number(t)),
              (t = new Date(1e3 * t)),
              (v[i >> 2] = t.getSeconds()),
              (v[(i + 4) >> 2] = t.getMinutes()),
              (v[(i + 8) >> 2] = t.getHours()),
              (v[(i + 12) >> 2] = t.getDate()),
              (v[(i + 16) >> 2] = t.getMonth()),
              (v[(i + 20) >> 2] = t.getFullYear() - 1900),
              (v[(i + 24) >> 2] = t.getDay()),
              (v[(i + 28) >> 2] =
                ((Ji(t.getFullYear()) ? qi : Xi)[t.getMonth()] +
                  t.getDate() -
                  1) |
                0),
              (v[(i + 36) >> 2] = -(60 * t.getTimezoneOffset())));
            var a = new Date(t.getFullYear(), 6, 1).getTimezoneOffset(),
              c = new Date(t.getFullYear(), 0, 1).getTimezoneOffset();
            v[(i + 32) >> 2] =
              (a != c && t.getTimezoneOffset() == Math.min(c, a)) | 0;
          },
          C: function (t) {
            var i = new Date(
                v[(t + 20) >> 2] + 1900,
                v[(t + 16) >> 2],
                v[(t + 12) >> 2],
                v[(t + 8) >> 2],
                v[(t + 4) >> 2],
                v[t >> 2],
                0,
              ),
              a = v[(t + 32) >> 2],
              c = i.getTimezoneOffset(),
              u = new Date(i.getFullYear(), 6, 1).getTimezoneOffset(),
              b = new Date(i.getFullYear(), 0, 1).getTimezoneOffset(),
              T = Math.min(b, u);
            return (
              0 > a
                ? (v[(t + 32) >> 2] = +(u != b && T == c))
                : 0 < a != (T == c) &&
                  ((u = Math.max(b, u)),
                  i.setTime(i.getTime() + 6e4 * ((0 < a ? T : u) - c))),
              (v[(t + 24) >> 2] = i.getDay()),
              (v[(t + 28) >> 2] =
                ((Ji(i.getFullYear()) ? qi : Xi)[i.getMonth()] +
                  i.getDate() -
                  1) |
                0),
              (v[t >> 2] = i.getSeconds()),
              (v[(t + 4) >> 2] = i.getMinutes()),
              (v[(t + 8) >> 2] = i.getHours()),
              (v[(t + 12) >> 2] = i.getDate()),
              (v[(t + 16) >> 2] = i.getMonth()),
              (v[(t + 20) >> 2] = i.getYear()),
              (t = i.getTime()),
              BigInt(isNaN(t) ? -1 : t / 1e3)
            );
          },
          x: function (t, i, a, c, u, b, T) {
            u = -9007199254740992 > u || 9007199254740992 < u ? NaN : Number(u);
            try {
              var U = gt(c),
                Y = m.bg(U, t, u, i, a),
                X = Y.Df;
              return ((v[b >> 2] = Y.Ag), ($[T >> 2] = X), 0);
            } catch (we) {
              if (typeof m > "u" || we.name !== "ErrnoError") throw we;
              return -we.Lf;
            }
          },
          z: function (t, i, a, c, u, b) {
            b = -9007199254740992 > b || 9007199254740992 < b ? NaN : Number(b);
            try {
              var T = gt(u);
              if (a & 2) {
                if (((a = b), !m.isFile(T.node.mode))) throw new m.Ef(43);
                if (!(c & 2)) {
                  var U = C.slice(t, t + i);
                  m.eg(T, U, a, i, c);
                }
              }
            } catch (Y) {
              if (typeof m > "u" || Y.name !== "ErrnoError") throw Y;
              return -Y.Lf;
            }
          },
          D: (t, i, a, c) => {
            var u = new Date().getFullYear(),
              b = new Date(u, 0, 1).getTimezoneOffset();
            ((u = new Date(u, 6, 1).getTimezoneOffset()),
              ($[t >> 2] = 60 * Math.max(b, u)),
              (v[i >> 2] = +(b != u)),
              (i = (T) => {
                var U = Math.abs(T);
                return `UTC${0 <= T ? "-" : "+"}${String(Math.floor(U / 60)).padStart(2, "0")}${String(U % 60).padStart(2, "0")}`;
              }),
              (t = i(b)),
              (i = i(u)),
              u < b
                ? (mn(t, C, a, 17), mn(i, C, c, 17))
                : (mn(t, C, c, 17), mn(i, C, a, 17)));
          },
          M: function (t, i, a) {
            return 0 <= t && 3 >= t
              ? ((Ge[a >> 3] = BigInt(
                  Math.round(1e6 * (t === 0 ? Date.now() : performance.now())),
                )),
                0)
              : 28;
          },
          s: (t, i, a) => {
            ei.length = 0;
            for (var c; (c = C[i++]);) {
              var u = c != 105;
              ((u &= c != 112),
                (a += u && a % 8 ? 4 : 0),
                ei.push(
                  c == 112
                    ? $[a >> 2]
                    : c == 106
                      ? Ge[a >> 3]
                      : c == 105
                        ? v[a >> 2]
                        : Ue[a >> 3],
                ),
                (a += u ? 8 : 4));
            }
            return Hd[t](...ei);
          },
          L: () => Date.now(),
          u: (t) => {
            var i = C.length;
            if (((t >>>= 0), 2147483648 < t)) return !1;
            for (var a = 1; 4 >= a; a *= 2) {
              var c = i * (1 + 0.2 / a);
              c = Math.min(c, t + 100663296);
              e: {
                c =
                  ((Math.min(
                    2147483648,
                    65536 * Math.ceil(Math.max(t, c) / 65536),
                  ) -
                    O.buffer.byteLength +
                    65535) /
                    65536) |
                  0;
                try {
                  (O.grow(c), or());
                  var u = 1;
                  break e;
                } catch {}
                u = void 0;
              }
              if (u) return !0;
            }
            return !1;
          },
          F: (t, i) => {
            var a = 0,
              c = 0,
              u;
            for (u of Yi()) {
              var b = i + a;
              (($[(t + c) >> 2] = b), (a += mn(u, C, b, 1 / 0) + 1), (c += 4));
            }
            return 0;
          },
          G: (t, i) => {
            var a = Yi();
            (($[t >> 2] = a.length), (t = 0));
            for (var c of a) t += Rr(c) + 1;
            return (($[i >> 2] = t), 0);
          },
          R: (t) => {
            (_o || (e.onExit?.(t), (H = !0)), g(t, new Jo(t)));
          },
          m: function (t) {
            try {
              var i = gt(t);
              return (m.close(i), 0);
            } catch (a) {
              if (typeof m > "u" || a.name !== "ErrnoError") throw a;
              return a.Lf;
            }
          },
          o: function (t, i, a, c) {
            try {
              e: {
                var u = gt(t);
                t = i;
                for (var b, T = (i = 0); T < a; T++) {
                  var U = $[t >> 2],
                    Y = $[(t + 4) >> 2];
                  t += 8;
                  var X = m.read(u, A, U, Y, b);
                  if (0 > X) {
                    var we = -1;
                    break e;
                  }
                  if (((i += X), X < Y)) break;
                  typeof b < "u" && (b += X);
                }
                we = i;
              }
              return (($[c >> 2] = we), 0);
            } catch (ce) {
              if (typeof m > "u" || ce.name !== "ErrnoError") throw ce;
              return ce.Lf;
            }
          },
          E: function (t, i, a, c) {
            i = -9007199254740992 > i || 9007199254740992 < i ? NaN : Number(i);
            try {
              if (isNaN(i)) return 61;
              var u = gt(t);
              return (
                m.Nf(u, i, a),
                (Ge[c >> 3] = BigInt(u.position)),
                u.qg && i === 0 && a === 0 && (u.qg = null),
                0
              );
            } catch (b) {
              if (typeof m > "u" || b.name !== "ErrnoError") throw b;
              return b.Lf;
            }
          },
          l: function (t, i, a, c) {
            try {
              e: {
                var u = gt(t);
                t = i;
                for (var b, T = (i = 0); T < a; T++) {
                  var U = $[t >> 2],
                    Y = $[(t + 4) >> 2];
                  t += 8;
                  var X = m.write(u, A, U, Y, b);
                  if (0 > X) {
                    var we = -1;
                    break e;
                  }
                  if (((i += X), X < Y)) break;
                  typeof b < "u" && (b += X);
                }
                we = i;
              }
              return (($[c >> 2] = we), 0);
            } catch (ce) {
              if (typeof m > "u" || ce.name !== "ErrnoError") throw ce;
              return ce.Lf;
            }
          },
          c: zd,
          e: qd,
          b: Wd,
          h: Xd,
          i: Kd,
          d: $d,
          f: Jd,
          g: Vd,
          j: Yd,
          q: Zd,
          r: Qd,
        };
      function Wd(t, i, a, c) {
        var u = jt();
        try {
          return Zt(t)(i, a, c);
        } catch (b) {
          if ((Mt(u), b !== b + 0)) throw b;
          Lt(1, 0);
        }
      }
      function $d(t, i) {
        var a = jt();
        try {
          Zt(t)(i);
        } catch (c) {
          if ((Mt(a), c !== c + 0)) throw c;
          Lt(1, 0);
        }
      }
      function zd(t, i) {
        var a = jt();
        try {
          return Zt(t)(i);
        } catch (c) {
          if ((Mt(a), c !== c + 0)) throw c;
          Lt(1, 0);
        }
      }
      function Vd(t, i, a, c) {
        var u = jt();
        try {
          Zt(t)(i, a, c);
        } catch (b) {
          if ((Mt(u), b !== b + 0)) throw b;
          Lt(1, 0);
        }
      }
      function Jd(t, i, a) {
        var c = jt();
        try {
          Zt(t)(i, a);
        } catch (u) {
          if ((Mt(c), u !== u + 0)) throw u;
          Lt(1, 0);
        }
      }
      function qd(t, i, a) {
        var c = jt();
        try {
          return Zt(t)(i, a);
        } catch (u) {
          if ((Mt(c), u !== u + 0)) throw u;
          Lt(1, 0);
        }
      }
      function Xd(t, i, a, c, u) {
        var b = jt();
        try {
          return Zt(t)(i, a, c, u);
        } catch (T) {
          if ((Mt(b), T !== T + 0)) throw T;
          Lt(1, 0);
        }
      }
      function Yd(t, i, a, c, u) {
        var b = jt();
        try {
          Zt(t)(i, a, c, u);
        } catch (T) {
          if ((Mt(b), T !== T + 0)) throw T;
          Lt(1, 0);
        }
      }
      function Kd(t, i, a, c, u, b) {
        var T = jt();
        try {
          return Zt(t)(i, a, c, u, b);
        } catch (U) {
          if ((Mt(T), U !== U + 0)) throw U;
          Lt(1, 0);
        }
      }
      function Qd(t, i, a, c, u, b, T, U, Y, X) {
        var we = jt();
        try {
          Zt(t)(i, a, c, u, b, T, U, Y, X);
        } catch (ce) {
          if ((Mt(we), ce !== ce + 0)) throw ce;
          Lt(1, 0);
        }
      }
      function Zd(t, i, a, c, u, b) {
        var T = jt();
        try {
          Zt(t)(i, a, c, u, b);
        } catch (U) {
          if ((Mt(T), U !== U + 0)) throw U;
          Lt(1, 0);
        }
      }
      function ii() {
        function t() {
          if (((e.calledRun = !0), !H)) {
            if (
              ((Kt = !0),
              e.noFSInit || m.rg || m.hg(),
              $n.U(),
              (m.Gg = !1),
              V?.(e),
              e.onRuntimeInitialized?.(),
              e.postRun)
            )
              for (
                typeof e.postRun == "function" && (e.postRun = [e.postRun]);
                e.postRun.length;
              ) {
                var i = e.postRun.shift();
                vr.push(i);
              }
            ao(vr);
          }
        }
        if (0 < We) At = ii;
        else {
          if (e.preRun)
            for (
              typeof e.preRun == "function" && (e.preRun = [e.preRun]);
              e.preRun.length;
            )
              qo();
          (ao(Er),
            0 < We
              ? (At = ii)
              : e.setStatus
                ? (e.setStatus("Running..."),
                  setTimeout(() => {
                    (setTimeout(() => e.setStatus(""), 1), t());
                  }, 1))
                : t());
        }
      }
      var $n;
      (($n = await (async function () {
        function t(a) {
          return (
            ($n = a.exports),
            (O = $n.T),
            or(),
            (Qi = $n.da),
            (a = $n),
            (e._emscripten_bind_ParagraphJustification___destroy___0 = Zi =
              a.V),
            (e._emscripten_bind_BoolPtr___destroy___0 = ea = a.W),
            (e._emscripten_bind_TessResultRenderer_BeginDocument_1 = ta = a.X),
            (e._emscripten_bind_TessResultRenderer_AddImage_1 = na = a.Y),
            (e._emscripten_bind_TessResultRenderer_EndDocument_0 = ra = a.Z),
            (e._emscripten_bind_TessResultRenderer_happy_0 = oa = a._),
            (e._emscripten_bind_TessResultRenderer_file_extension_0 = ia = a.$),
            (e._emscripten_bind_TessResultRenderer_title_0 = aa = a.aa),
            (e._emscripten_bind_TessResultRenderer_imagenum_0 = _a = a.ba),
            (e._emscripten_bind_TessResultRenderer___destroy___0 = sa = a.ca),
            (e._emscripten_bind_LongStarPtr___destroy___0 = fa = a.ea),
            (e._emscripten_bind_VoidPtr___destroy___0 = pa = a.fa),
            (e._emscripten_bind_ResultIterator_ResultIterator_1 = ca = a.ga),
            (e._emscripten_bind_ResultIterator_Begin_0 = da = a.ha),
            (e._emscripten_bind_ResultIterator_RestartParagraph_0 = ua = a.ia),
            (e._emscripten_bind_ResultIterator_IsWithinFirstTextlineOfParagraph_0 =
              la =
                a.ja),
            (e._emscripten_bind_ResultIterator_RestartRow_0 = ha = a.ka),
            (e._emscripten_bind_ResultIterator_Next_1 = ma = a.la),
            (e._emscripten_bind_ResultIterator_IsAtBeginningOf_1 = ga = a.ma),
            (e._emscripten_bind_ResultIterator_IsAtFinalElement_2 = ba = a.na),
            (e._emscripten_bind_ResultIterator_Cmp_1 = ya = a.oa),
            (e._emscripten_bind_ResultIterator_SetBoundingBoxComponents_2 = wa =
              a.pa),
            (e._emscripten_bind_ResultIterator_BoundingBox_5 = Da = a.qa),
            (e._emscripten_bind_ResultIterator_BoundingBox_6 = xa = a.ra),
            (e._emscripten_bind_ResultIterator_BoundingBoxInternal_5 = Ta =
              a.sa),
            (e._emscripten_bind_ResultIterator_Empty_1 = Ia = a.ta),
            (e._emscripten_bind_ResultIterator_BlockType_0 = va = a.ua),
            (e._emscripten_bind_ResultIterator_BlockPolygon_0 = Ea = a.va),
            (e._emscripten_bind_ResultIterator_GetBinaryImage_1 = Pa = a.wa),
            (e._emscripten_bind_ResultIterator_GetImage_5 = Sa = a.xa),
            (e._emscripten_bind_ResultIterator_Baseline_5 = Oa = a.ya),
            (e._emscripten_bind_ResultIterator_RowAttributes_3 = ka = a.za),
            (e._emscripten_bind_ResultIterator_Orientation_4 = Ra = a.Aa),
            (e._emscripten_bind_ResultIterator_ParagraphInfo_4 = Aa = a.Ba),
            (e._emscripten_bind_ResultIterator_ParagraphIsLtr_0 = La = a.Ca),
            (e._emscripten_bind_ResultIterator_GetUTF8Text_1 = Ma = a.Da),
            (e._emscripten_bind_ResultIterator_SetLineSeparator_1 = ja = a.Ea),
            (e._emscripten_bind_ResultIterator_SetParagraphSeparator_1 = Na =
              a.Fa),
            (e._emscripten_bind_ResultIterator_Confidence_1 = Fa = a.Ga),
            (e._emscripten_bind_ResultIterator_WordFontAttributes_8 = Ba =
              a.Ha),
            (e._emscripten_bind_ResultIterator_WordRecognitionLanguage_0 = Ca =
              a.Ia),
            (e._emscripten_bind_ResultIterator_WordDirection_0 = Ga = a.Ja),
            (e._emscripten_bind_ResultIterator_WordIsFromDictionary_0 = Ha =
              a.Ka),
            (e._emscripten_bind_ResultIterator_WordIsNumeric_0 = Ua = a.La),
            (e._emscripten_bind_ResultIterator_HasBlamerInfo_0 = Wa = a.Ma),
            (e._emscripten_bind_ResultIterator_HasTruthString_0 = $a = a.Na),
            (e._emscripten_bind_ResultIterator_EquivalentToTruth_1 = za = a.Oa),
            (e._emscripten_bind_ResultIterator_WordTruthUTF8Text_0 = Va = a.Pa),
            (e._emscripten_bind_ResultIterator_WordNormedUTF8Text_0 = Ja =
              a.Qa),
            (e._emscripten_bind_ResultIterator_WordLattice_1 = qa = a.Ra),
            (e._emscripten_bind_ResultIterator_SymbolIsSuperscript_0 = Xa =
              a.Sa),
            (e._emscripten_bind_ResultIterator_SymbolIsSubscript_0 = Ya = a.Ta),
            (e._emscripten_bind_ResultIterator_SymbolIsDropcap_0 = Ka = a.Ua),
            (e._emscripten_bind_ResultIterator___destroy___0 = Qa = a.Va),
            (e._emscripten_bind_TextlineOrder___destroy___0 = Za = a.Wa),
            (e._emscripten_bind_ETEXT_DESC___destroy___0 = e_ = a.Xa),
            (e._emscripten_bind_PageIterator_Begin_0 = t_ = a.Ya),
            (e._emscripten_bind_PageIterator_RestartParagraph_0 = n_ = a.Za),
            (e._emscripten_bind_PageIterator_IsWithinFirstTextlineOfParagraph_0 =
              r_ =
                a._a),
            (e._emscripten_bind_PageIterator_RestartRow_0 = o_ = a.$a),
            (e._emscripten_bind_PageIterator_Next_1 = i_ = a.ab),
            (e._emscripten_bind_PageIterator_IsAtBeginningOf_1 = a_ = a.bb),
            (e._emscripten_bind_PageIterator_IsAtFinalElement_2 = __ = a.cb),
            (e._emscripten_bind_PageIterator_Cmp_1 = s_ = a.db),
            (e._emscripten_bind_PageIterator_SetBoundingBoxComponents_2 = f_ =
              a.eb),
            (e._emscripten_bind_PageIterator_BoundingBox_5 = p_ = a.fb),
            (e._emscripten_bind_PageIterator_BoundingBox_6 = c_ = a.gb),
            (e._emscripten_bind_PageIterator_BoundingBoxInternal_5 = d_ = a.hb),
            (e._emscripten_bind_PageIterator_Empty_1 = u_ = a.ib),
            (e._emscripten_bind_PageIterator_BlockType_0 = l_ = a.jb),
            (e._emscripten_bind_PageIterator_BlockPolygon_0 = h_ = a.kb),
            (e._emscripten_bind_PageIterator_GetBinaryImage_1 = m_ = a.lb),
            (e._emscripten_bind_PageIterator_GetImage_5 = g_ = a.mb),
            (e._emscripten_bind_PageIterator_Baseline_5 = b_ = a.nb),
            (e._emscripten_bind_PageIterator_Orientation_4 = y_ = a.ob),
            (e._emscripten_bind_PageIterator_ParagraphInfo_4 = w_ = a.pb),
            (e._emscripten_bind_PageIterator___destroy___0 = D_ = a.qb),
            (e._emscripten_bind_WritingDirection___destroy___0 = x_ = a.rb),
            (e._emscripten_bind_WordChoiceIterator_WordChoiceIterator_1 = T_ =
              a.sb),
            (e._emscripten_bind_WordChoiceIterator_Next_0 = I_ = a.tb),
            (e._emscripten_bind_WordChoiceIterator_GetUTF8Text_0 = v_ = a.ub),
            (e._emscripten_bind_WordChoiceIterator_Confidence_0 = E_ = a.vb),
            (e._emscripten_bind_WordChoiceIterator___destroy___0 = P_ = a.wb),
            (e._emscripten_bind_Box_get_x_0 = S_ = a.xb),
            (e._emscripten_bind_Box_get_y_0 = O_ = a.yb),
            (e._emscripten_bind_Box_get_w_0 = k_ = a.zb),
            (e._emscripten_bind_Box_get_h_0 = R_ = a.Ab),
            (e._emscripten_bind_Box_get_refcount_0 = A_ = a.Bb),
            (e._emscripten_bind_Box___destroy___0 = L_ = a.Cb),
            (e._emscripten_bind_TessPDFRenderer_TessPDFRenderer_3 = M_ = a.Db),
            (e._emscripten_bind_TessPDFRenderer_BeginDocument_1 = j_ = a.Eb),
            (e._emscripten_bind_TessPDFRenderer_AddImage_1 = N_ = a.Fb),
            (e._emscripten_bind_TessPDFRenderer_EndDocument_0 = F_ = a.Gb),
            (e._emscripten_bind_TessPDFRenderer_happy_0 = B_ = a.Hb),
            (e._emscripten_bind_TessPDFRenderer_file_extension_0 = C_ = a.Ib),
            (e._emscripten_bind_TessPDFRenderer_title_0 = G_ = a.Jb),
            (e._emscripten_bind_TessPDFRenderer_imagenum_0 = H_ = a.Kb),
            (e._emscripten_bind_TessPDFRenderer___destroy___0 = U_ = a.Lb),
            (e._emscripten_bind_PixaPtr___destroy___0 = W_ = a.Mb),
            (e._emscripten_bind_FloatPtr___destroy___0 = $_ = a.Nb),
            (e._emscripten_bind_ChoiceIterator_ChoiceIterator_1 = z_ = a.Ob),
            (e._emscripten_bind_ChoiceIterator_Next_0 = V_ = a.Pb),
            (e._emscripten_bind_ChoiceIterator_GetUTF8Text_0 = J_ = a.Qb),
            (e._emscripten_bind_ChoiceIterator_Confidence_0 = q_ = a.Rb),
            (e._emscripten_bind_ChoiceIterator___destroy___0 = X_ = a.Sb),
            (e._emscripten_bind_PixPtr___destroy___0 = Y_ = a.Tb),
            (e._emscripten_bind_UNICHARSET_get_script_from_script_id_1 = K_ =
              a.Ub),
            (e._emscripten_bind_UNICHARSET_get_script_id_from_name_1 = Q_ =
              a.Vb),
            (e._emscripten_bind_UNICHARSET_get_script_table_size_0 = Z_ = a.Wb),
            (e._emscripten_bind_UNICHARSET___destroy___0 = es = a.Xb),
            (e._emscripten_bind_IntPtr___destroy___0 = ts = a.Yb),
            (e._emscripten_bind_Orientation___destroy___0 = ns = a.Zb),
            (e._emscripten_bind_OSBestResult_get_orientation_id_0 = rs = a._b),
            (e._emscripten_bind_OSBestResult_get_script_id_0 = os = a.$b),
            (e._emscripten_bind_OSBestResult_get_sconfidence_0 = is = a.ac),
            (e._emscripten_bind_OSBestResult_get_oconfidence_0 = as = a.bc),
            (e._emscripten_bind_OSBestResult___destroy___0 = _s = a.cc),
            (e._emscripten_bind_Boxa_get_n_0 = ss = a.dc),
            (e._emscripten_bind_Boxa_get_nalloc_0 = fs = a.ec),
            (e._emscripten_bind_Boxa_get_refcount_0 = ps = a.fc),
            (e._emscripten_bind_Boxa_get_box_0 = cs = a.gc),
            (e._emscripten_bind_Boxa___destroy___0 = ds = a.hc),
            (e._emscripten_bind_PixColormap_get_array_0 = us = a.ic),
            (e._emscripten_bind_PixColormap_get_depth_0 = ls = a.jc),
            (e._emscripten_bind_PixColormap_get_nalloc_0 = hs = a.kc),
            (e._emscripten_bind_PixColormap_get_n_0 = ms = a.lc),
            (e._emscripten_bind_PixColormap___destroy___0 = gs = a.mc),
            (e._emscripten_bind_Pta_get_n_0 = bs = a.nc),
            (e._emscripten_bind_Pta_get_nalloc_0 = ys = a.oc),
            (e._emscripten_bind_Pta_get_refcount_0 = ws = a.pc),
            (e._emscripten_bind_Pta_get_x_0 = Ds = a.qc),
            (e._emscripten_bind_Pta_get_y_0 = xs = a.rc),
            (e._emscripten_bind_Pta___destroy___0 = Ts = a.sc),
            (e._emscripten_bind_Pix_get_w_0 = Is = a.tc),
            (e._emscripten_bind_Pix_get_h_0 = vs = a.uc),
            (e._emscripten_bind_Pix_get_d_0 = Es = a.vc),
            (e._emscripten_bind_Pix_get_spp_0 = Ps = a.wc),
            (e._emscripten_bind_Pix_get_wpl_0 = Ss = a.xc),
            (e._emscripten_bind_Pix_get_refcount_0 = Os = a.yc),
            (e._emscripten_bind_Pix_get_xres_0 = ks = a.zc),
            (e._emscripten_bind_Pix_get_yres_0 = Rs = a.Ac),
            (e._emscripten_bind_Pix_get_informat_0 = As = a.Bc),
            (e._emscripten_bind_Pix_get_special_0 = Ls = a.Cc),
            (e._emscripten_bind_Pix_get_text_0 = Ms = a.Dc),
            (e._emscripten_bind_Pix_get_colormap_0 = js = a.Ec),
            (e._emscripten_bind_Pix_get_data_0 = Ns = a.Fc),
            (e._emscripten_bind_Pix___destroy___0 = Fs = a.Gc),
            (e._emscripten_bind_DoublePtr___destroy___0 = Bs = a.Hc),
            (e._emscripten_bind_Dawg___destroy___0 = Cs = a.Ic),
            (e._emscripten_bind_BoxPtr___destroy___0 = Gs = a.Jc),
            (e._emscripten_bind_TessBaseAPI_TessBaseAPI_0 = Hs = a.Kc),
            (e._emscripten_bind_TessBaseAPI_Version_0 = Us = a.Lc),
            (e._emscripten_bind_TessBaseAPI_SetInputName_1 = Ws = a.Mc),
            (e._emscripten_bind_TessBaseAPI_GetInputName_0 = $s = a.Nc),
            (e._emscripten_bind_TessBaseAPI_SetInputImage_1 = zs = a.Oc),
            (e._emscripten_bind_TessBaseAPI_GetInputImage_0 = Vs = a.Pc),
            (e._emscripten_bind_TessBaseAPI_GetSourceYResolution_0 = Js = a.Qc),
            (e._emscripten_bind_TessBaseAPI_GetDatapath_0 = qs = a.Rc),
            (e._emscripten_bind_TessBaseAPI_SetOutputName_1 = Xs = a.Sc),
            (e._emscripten_bind_TessBaseAPI_SetVariable_2 = Ys = a.Tc),
            (e._emscripten_bind_TessBaseAPI_SetDebugVariable_2 = Ks = a.Uc),
            (e._emscripten_bind_TessBaseAPI_GetIntVariable_2 = Qs = a.Vc),
            (e._emscripten_bind_TessBaseAPI_GetBoolVariable_2 = Zs = a.Wc),
            (e._emscripten_bind_TessBaseAPI_GetDoubleVariable_2 = ef = a.Xc),
            (e._emscripten_bind_TessBaseAPI_GetStringVariable_1 = tf = a.Yc),
            (e._emscripten_bind_TessBaseAPI_SaveParameters_1 = nf = a.Zc),
            (e._emscripten_bind_TessBaseAPI_RestoreParameters_1 = rf = a._c),
            (e._emscripten_bind_TessBaseAPI_Init_2 = of = a.$c),
            (e._emscripten_bind_TessBaseAPI_Init_3 = af = a.ad),
            (e._emscripten_bind_TessBaseAPI_Init_4 = ri = a.bd),
            (e._emscripten_bind_TessBaseAPI_GetInitLanguagesAsString_0 = _f =
              a.cd),
            (e._emscripten_bind_TessBaseAPI_InitForAnalysePage_0 = sf = a.dd),
            (e._emscripten_bind_TessBaseAPI_ReadConfigFile_1 = ff = a.ed),
            (e._emscripten_bind_TessBaseAPI_ReadDebugConfigFile_1 = pf = a.fd),
            (e._emscripten_bind_TessBaseAPI_SetPageSegMode_1 = cf = a.gd),
            (e._emscripten_bind_TessBaseAPI_GetPageSegMode_0 = df = a.hd),
            (e._emscripten_bind_TessBaseAPI_TesseractRect_7 = uf = a.id),
            (e._emscripten_bind_TessBaseAPI_ClearAdaptiveClassifier_0 = lf =
              a.jd),
            (e._emscripten_bind_TessBaseAPI_SetImage_1 = hf = a.kd),
            (e._emscripten_bind_TessBaseAPI_SetImage_5 = mf = a.ld),
            (e._emscripten_bind_TessBaseAPI_SetImageFile_1 = gf = a.md),
            (e._emscripten_bind_TessBaseAPI_SetSourceResolution_1 = bf = a.nd),
            (e._emscripten_bind_TessBaseAPI_SetRectangle_4 = yf = a.od),
            (e._emscripten_bind_TessBaseAPI_GetThresholdedImage_0 = wf = a.pd),
            (e._emscripten_bind_TessBaseAPI_WriteImage_0 = Df = a.qd),
            (e._emscripten_bind_TessBaseAPI_FindLines_0 = xf = a.rd),
            (e._emscripten_bind_TessBaseAPI_GetGradient_0 = Tf = a.sd),
            (e._emscripten_bind_TessBaseAPI_GetRegions_1 = If = a.td),
            (e._emscripten_bind_TessBaseAPI_GetTextlines_2 = vf = a.ud),
            (e._emscripten_bind_TessBaseAPI_GetTextlines_5 = Ef = a.vd),
            (e._emscripten_bind_TessBaseAPI_GetStrips_2 = Pf = a.wd),
            (e._emscripten_bind_TessBaseAPI_GetWords_1 = Sf = a.xd),
            (e._emscripten_bind_TessBaseAPI_GetConnectedComponents_1 = Of =
              a.yd),
            (e._emscripten_bind_TessBaseAPI_GetComponentImages_4 = kf = a.zd),
            (e._emscripten_bind_TessBaseAPI_GetComponentImages_7 = Rf = a.Ad),
            (e._emscripten_bind_TessBaseAPI_GetThresholdedImageScaleFactor_0 =
              Af =
                a.Bd),
            (e._emscripten_bind_TessBaseAPI_AnalyseLayout_0 = Lf = a.Cd),
            (e._emscripten_bind_TessBaseAPI_AnalyseLayout_1 = Mf = a.Dd),
            (e._emscripten_bind_TessBaseAPI_Recognize_1 = jf = a.Ed),
            (e._emscripten_bind_TessBaseAPI_ProcessPages_4 = Nf = a.Fd),
            (e._emscripten_bind_TessBaseAPI_ProcessPage_6 = Ff = a.Gd),
            (e._emscripten_bind_TessBaseAPI_GetIterator_0 = Bf = a.Hd),
            (e._emscripten_bind_TessBaseAPI_GetUTF8Text_0 = Cf = a.Id),
            (e._emscripten_bind_TessBaseAPI_GetHOCRText_1 = Gf = a.Jd),
            (e._emscripten_bind_TessBaseAPI_GetJSONText_1 = Hf = a.Kd),
            (e._emscripten_bind_TessBaseAPI_GetTSVText_1 = Uf = a.Ld),
            (e._emscripten_bind_TessBaseAPI_GetBoxText_1 = Wf = a.Md),
            (e._emscripten_bind_TessBaseAPI_GetUNLVText_0 = $f = a.Nd),
            (e._emscripten_bind_TessBaseAPI_GetOsdText_1 = zf = a.Od),
            (e._emscripten_bind_TessBaseAPI_MeanTextConf_0 = Vf = a.Pd),
            (e._emscripten_bind_TessBaseAPI_AllWordConfidences_0 = Jf = a.Qd),
            (e._emscripten_bind_TessBaseAPI_Clear_0 = qf = a.Rd),
            (e._emscripten_bind_TessBaseAPI_End_0 = Xf = a.Sd),
            (e._emscripten_bind_TessBaseAPI_ClearPersistentCache_0 = Yf = a.Td),
            (e._emscripten_bind_TessBaseAPI_IsValidWord_1 = Kf = a.Ud),
            (e._emscripten_bind_TessBaseAPI_IsValidCharacter_1 = Qf = a.Vd),
            (e._emscripten_bind_TessBaseAPI_DetectOS_1 = Zf = a.Wd),
            (e._emscripten_bind_TessBaseAPI_GetUnichar_1 = ep = a.Xd),
            (e._emscripten_bind_TessBaseAPI_GetDawg_1 = tp = a.Yd),
            (e._emscripten_bind_TessBaseAPI_NumDawgs_0 = np = a.Zd),
            (e._emscripten_bind_TessBaseAPI_oem_0 = rp = a._d),
            (e._emscripten_bind_TessBaseAPI___destroy___0 = op = a.$d),
            (e._emscripten_bind_OSResults_OSResults_0 = ip = a.ae),
            (e._emscripten_bind_OSResults_print_scores_0 = ap = a.be),
            (e._emscripten_bind_OSResults_get_best_result_0 = _p = a.ce),
            (e._emscripten_bind_OSResults_get_unicharset_0 = sp = a.de),
            (e._emscripten_bind_OSResults___destroy___0 = fp = a.ee),
            (e._emscripten_bind_Pixa_get_n_0 = pp = a.fe),
            (e._emscripten_bind_Pixa_get_nalloc_0 = cp = a.ge),
            (e._emscripten_bind_Pixa_get_refcount_0 = dp = a.he),
            (e._emscripten_bind_Pixa_get_pix_0 = up = a.ie),
            (e._emscripten_bind_Pixa_get_boxa_0 = lp = a.je),
            (e._emscripten_bind_Pixa___destroy___0 = hp = a.ke),
            (e._emscripten_enum_PageIteratorLevel_RIL_BLOCK = mp = a.le),
            (e._emscripten_enum_PageIteratorLevel_RIL_PARA = gp = a.me),
            (e._emscripten_enum_PageIteratorLevel_RIL_TEXTLINE = bp = a.ne),
            (e._emscripten_enum_PageIteratorLevel_RIL_WORD = yp = a.oe),
            (e._emscripten_enum_PageIteratorLevel_RIL_SYMBOL = wp = a.pe),
            (e._emscripten_enum_OcrEngineMode_OEM_TESSERACT_ONLY = Dp = a.qe),
            (e._emscripten_enum_OcrEngineMode_OEM_LSTM_ONLY = xp = a.re),
            (e._emscripten_enum_OcrEngineMode_OEM_TESSERACT_LSTM_COMBINED = Tp =
              a.se),
            (e._emscripten_enum_OcrEngineMode_OEM_DEFAULT = Ip = a.te),
            (e._emscripten_enum_OcrEngineMode_OEM_COUNT = vp = a.ue),
            (e._emscripten_enum_WritingDirection__WRITING_DIRECTION_LEFT_TO_RIGHT =
              Ep =
                a.ve),
            (e._emscripten_enum_WritingDirection__WRITING_DIRECTION_RIGHT_TO_LEFT =
              Pp =
                a.we),
            (e._emscripten_enum_WritingDirection__WRITING_DIRECTION_TOP_TO_BOTTOM =
              Sp =
                a.xe),
            (e._emscripten_enum_PolyBlockType_PT_UNKNOWN = Op = a.ye),
            (e._emscripten_enum_PolyBlockType_PT_FLOWING_TEXT = kp = a.ze),
            (e._emscripten_enum_PolyBlockType_PT_HEADING_TEXT = Rp = a.Ae),
            (e._emscripten_enum_PolyBlockType_PT_PULLOUT_TEXT = Ap = a.Be),
            (e._emscripten_enum_PolyBlockType_PT_EQUATION = Lp = a.Ce),
            (e._emscripten_enum_PolyBlockType_PT_INLINE_EQUATION = Mp = a.De),
            (e._emscripten_enum_PolyBlockType_PT_TABLE = jp = a.Ee),
            (e._emscripten_enum_PolyBlockType_PT_VERTICAL_TEXT = Np = a.Fe),
            (e._emscripten_enum_PolyBlockType_PT_CAPTION_TEXT = Fp = a.Ge),
            (e._emscripten_enum_PolyBlockType_PT_FLOWING_IMAGE = Bp = a.He),
            (e._emscripten_enum_PolyBlockType_PT_HEADING_IMAGE = Cp = a.Ie),
            (e._emscripten_enum_PolyBlockType_PT_PULLOUT_IMAGE = Gp = a.Je),
            (e._emscripten_enum_PolyBlockType_PT_HORZ_LINE = Hp = a.Ke),
            (e._emscripten_enum_PolyBlockType_PT_VERT_LINE = Up = a.Le),
            (e._emscripten_enum_PolyBlockType_PT_NOISE = Wp = a.Me),
            (e._emscripten_enum_PolyBlockType_PT_COUNT = $p = a.Ne),
            (e._emscripten_enum_StrongScriptDirection_DIR_NEUTRAL = zp = a.Oe),
            (e._emscripten_enum_StrongScriptDirection_DIR_LEFT_TO_RIGHT = Vp =
              a.Pe),
            (e._emscripten_enum_StrongScriptDirection_DIR_RIGHT_TO_LEFT = Jp =
              a.Qe),
            (e._emscripten_enum_StrongScriptDirection_DIR_MIX = qp = a.Re),
            (e._emscripten_enum_ParagraphJustification__JUSTIFICATION_UNKNOWN =
              Xp =
                a.Se),
            (e._emscripten_enum_ParagraphJustification__JUSTIFICATION_LEFT =
              Yp =
                a.Te),
            (e._emscripten_enum_ParagraphJustification__JUSTIFICATION_CENTER =
              Kp =
                a.Ue),
            (e._emscripten_enum_ParagraphJustification__JUSTIFICATION_RIGHT =
              Qp =
                a.Ve),
            (e._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_LEFT_TO_RIGHT =
              Zp =
                a.We),
            (e._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_RIGHT_TO_LEFT =
              ec =
                a.Xe),
            (e._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_TOP_TO_BOTTOM =
              tc =
                a.Ye),
            (e._emscripten_enum_Orientation__ORIENTATION_PAGE_UP = nc = a.Ze),
            (e._emscripten_enum_Orientation__ORIENTATION_PAGE_RIGHT = rc =
              a._e),
            (e._emscripten_enum_Orientation__ORIENTATION_PAGE_DOWN = oc = a.$e),
            (e._emscripten_enum_Orientation__ORIENTATION_PAGE_LEFT = ic = a.af),
            (e._emscripten_enum_PageSegMode_PSM_OSD_ONLY = ac = a.bf),
            (e._emscripten_enum_PageSegMode_PSM_AUTO_OSD = _c = a.cf),
            (e._emscripten_enum_PageSegMode_PSM_AUTO_ONLY = sc = a.df),
            (e._emscripten_enum_PageSegMode_PSM_AUTO = fc = a.ef),
            (e._emscripten_enum_PageSegMode_PSM_SINGLE_COLUMN = pc = a.ff),
            (e._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK_VERT_TEXT = cc =
              a.gf),
            (e._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK = dc = a.hf),
            (e._emscripten_enum_PageSegMode_PSM_SINGLE_LINE = uc = a.jf),
            (e._emscripten_enum_PageSegMode_PSM_SINGLE_WORD = lc = a.kf),
            (e._emscripten_enum_PageSegMode_PSM_CIRCLE_WORD = hc = a.lf),
            (e._emscripten_enum_PageSegMode_PSM_SINGLE_CHAR = mc = a.mf),
            (e._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT = gc = a.nf),
            (e._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT_OSD = bc = a.of),
            (e._emscripten_enum_PageSegMode_PSM_RAW_LINE = yc = a.pf),
            (e._emscripten_enum_PageSegMode_PSM_COUNT = wc = a.qf),
            (e._pixDestroy = a.rf),
            (e._ptaDestroy = a.sf),
            (e._boxaDestroy = a.tf),
            (e._pixaDestroy = a.uf),
            (e._pixReadMem = a.vf),
            (e._free = bn = a.wf),
            (e._malloc = oi = a.xf),
            (e._pixReadHeaderMem = a.yf),
            (Dc = a.zf),
            (Lt = a.Af),
            (Mt = a.Bf),
            (jt = a.Cf),
            $n
          );
        }
        var i = { a: Ud };
        return e.instantiateWasm
          ? new Promise((a) => {
              e.instantiateWasm(i, (c, u) => {
                a(t(c, u));
              });
            })
          : ((un ??= e.locateFile
              ? e.locateFile("tesseract-core-lstm.wasm", w)
              : w + "tesseract-core-lstm.wasm"),
            t((await Vo(i)).instance));
      })()),
        ii());
      function ee() {}
      ((ee.prototype = Object.create(ee.prototype)),
        (ee.prototype.constructor = ee),
        (ee.prototype.If = ee),
        (ee.Jf = {}),
        (e.WrapperObject = ee));
      function yn(t) {
        return (t || ee).Jf;
      }
      e.getCache = yn;
      function te(t, i) {
        var a = yn(i),
          c = a[t];
        return (
          c ||
          ((c = Object.create((i || ee).prototype)), (c.Df = t), (a[t] = c))
        );
      }
      ((e.wrapPointer = te),
        (e.castObject = function (t, i) {
          return te(t.Df, i);
        }),
        (e.NULL = te(0)),
        (e.destroy = function (t) {
          if (!t.__destroy__)
            throw "Error: Cannot destroy object. (Did you create it yourself?)";
          (t.__destroy__(), delete yn(t.If)[t.Df]);
        }),
        (e.compare = function (t, i) {
          return t.Df === i.Df;
        }),
        (e.getPointer = function (t) {
          return t.Df;
        }),
        (e.getClass = function (t) {
          return t.If;
        }));
      var fr = 0,
        bo = 0,
        yo = 0,
        wo = [],
        Do = 0;
      function Ne() {
        if (Do) {
          for (var t = 0; t < wo.length; t++) e._free(wo[t]);
          ((wo.length = 0), e._free(fr), (fr = 0), (bo += Do), (Do = 0));
        }
        (fr || ((bo += 128), (fr = e._malloc(bo)) || be()), (yo = 0));
      }
      function he(t) {
        if (typeof t == "string") {
          t = s(t);
          var i = A;
          if (
            (fr || be(),
            (i = t.length * i.BYTES_PER_ELEMENT),
            (i = (i + 7) & -8),
            yo + i >= bo)
          ) {
            (0 < i || be(), (Do += i));
            var a = e._malloc(i);
            wo.push(a);
          } else ((a = fr + yo), (yo += i));
          ((i = a), (a = A));
          var c = i;
          switch (a.BYTES_PER_ELEMENT) {
            case 2:
              c >>= 1;
              break;
            case 4:
              c >>= 2;
              break;
            case 8:
              c >>= 3;
          }
          for (var u = 0; u < t.length; u++) a[c + u] = t[u];
          return i;
        }
        return t;
      }
      function Sn() {
        throw "cannot construct a ParagraphJustification, no constructor in IDL";
      }
      ((Sn.prototype = Object.create(ee.prototype)),
        (Sn.prototype.constructor = Sn),
        (Sn.prototype.If = Sn),
        (Sn.Jf = {}),
        (e.ParagraphJustification = Sn),
        (Sn.prototype.__destroy__ = function () {
          Zi(this.Df);
        }));
      function on() {
        throw "cannot construct a BoolPtr, no constructor in IDL";
      }
      ((on.prototype = Object.create(ee.prototype)),
        (on.prototype.constructor = on),
        (on.prototype.If = on),
        (on.Jf = {}),
        (e.BoolPtr = on),
        (on.prototype.__destroy__ = function () {
          ea(this.Df);
        }));
      function ft() {
        throw "cannot construct a TessResultRenderer, no constructor in IDL";
      }
      ((ft.prototype = Object.create(ee.prototype)),
        (ft.prototype.constructor = ft),
        (ft.prototype.If = ft),
        (ft.Jf = {}),
        (e.TessResultRenderer = ft),
        (ft.prototype.BeginDocument = function (t) {
          var i = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            !!ta(i, t)
          );
        }),
        (ft.prototype.AddImage = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!na(i, t));
        }),
        (ft.prototype.EndDocument = function () {
          return !!ra(this.Df);
        }),
        (ft.prototype.happy = function () {
          return !!oa(this.Df);
        }),
        (ft.prototype.file_extension = function () {
          return Oe(ia(this.Df));
        }),
        (ft.prototype.title = ft.prototype.title =
          function () {
            return Oe(aa(this.Df));
          }),
        (ft.prototype.imagenum = function () {
          return _a(this.Df);
        }),
        (ft.prototype.__destroy__ = function () {
          sa(this.Df);
        }));
      function On() {
        throw "cannot construct a LongStarPtr, no constructor in IDL";
      }
      ((On.prototype = Object.create(ee.prototype)),
        (On.prototype.constructor = On),
        (On.prototype.If = On),
        (On.Jf = {}),
        (e.LongStarPtr = On),
        (On.prototype.__destroy__ = function () {
          fa(this.Df);
        }));
      function kn() {
        throw "cannot construct a VoidPtr, no constructor in IDL";
      }
      ((kn.prototype = Object.create(ee.prototype)),
        (kn.prototype.constructor = kn),
        (kn.prototype.If = kn),
        (kn.Jf = {}),
        (e.VoidPtr = kn),
        (kn.prototype.__destroy__ = function () {
          pa(this.Df);
        }));
      function J(t) {
        (t && typeof t == "object" && (t = t.Df),
          (this.Df = ca(t)),
          (yn(J)[this.Df] = this));
      }
      ((J.prototype = Object.create(ee.prototype)),
        (J.prototype.constructor = J),
        (J.prototype.If = J),
        (J.Jf = {}),
        (e.ResultIterator = J),
        (J.prototype.Begin = function () {
          da(this.Df);
        }),
        (J.prototype.RestartParagraph = function () {
          ua(this.Df);
        }),
        (J.prototype.IsWithinFirstTextlineOfParagraph = function () {
          return !!la(this.Df);
        }),
        (J.prototype.RestartRow = function () {
          ha(this.Df);
        }),
        (J.prototype.Next = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!ma(i, t));
        }),
        (J.prototype.IsAtBeginningOf = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!ga(i, t));
        }),
        (J.prototype.IsAtFinalElement = function (t, i) {
          var a = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            !!ba(a, t, i)
          );
        }),
        (J.prototype.Cmp = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), ya(i, t));
        }),
        (J.prototype.SetBoundingBoxComponents = function (t, i) {
          var a = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            wa(a, t, i));
        }),
        (J.prototype.BoundingBox = function (t, i, a, c, u, b) {
          var T = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            b && typeof b == "object" && (b = b.Df),
            b === void 0 ? !!Da(T, t, i, a, c, u) : !!xa(T, t, i, a, c, u, b)
          );
        }),
        (J.prototype.BoundingBoxInternal = function (t, i, a, c, u) {
          var b = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            !!Ta(b, t, i, a, c, u)
          );
        }),
        (J.prototype.Empty = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!Ia(i, t));
        }),
        (J.prototype.BlockType = function () {
          return va(this.Df);
        }),
        (J.prototype.BlockPolygon = function () {
          return te(Ea(this.Df), me);
        }),
        (J.prototype.GetBinaryImage = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), te(Pa(i, t), z));
        }),
        (J.prototype.GetImage = function (t, i, a, c, u) {
          var b = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            te(Sa(b, t, i, a, c, u), z)
          );
        }),
        (J.prototype.Baseline = function (t, i, a, c, u) {
          var b = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            !!Oa(b, t, i, a, c, u)
          );
        }),
        (J.prototype.RowAttributes = function (t, i, a) {
          var c = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            !!ka(c, t, i, a)
          );
        }),
        (J.prototype.Orientation = function (t, i, a, c) {
          var u = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            Ra(u, t, i, a, c));
        }),
        (J.prototype.ParagraphInfo = function (t, i, a, c) {
          var u = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            Aa(u, t, i, a, c));
        }),
        (J.prototype.ParagraphIsLtr = function () {
          return !!La(this.Df);
        }),
        (J.prototype.GetUTF8Text = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), Oe(Ma(i, t)));
        }),
        (J.prototype.SetLineSeparator = function (t) {
          var i = this.Df;
          (Ne(), (t = t && typeof t == "object" ? t.Df : he(t)), ja(i, t));
        }),
        (J.prototype.SetParagraphSeparator = function (t) {
          var i = this.Df;
          (Ne(), (t = t && typeof t == "object" ? t.Df : he(t)), Na(i, t));
        }),
        (J.prototype.Confidence = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), Fa(i, t));
        }),
        (J.prototype.WordFontAttributes = function (t, i, a, c, u, b, T, U) {
          var Y = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            b && typeof b == "object" && (b = b.Df),
            T && typeof T == "object" && (T = T.Df),
            U && typeof U == "object" && (U = U.Df),
            Oe(Ba(Y, t, i, a, c, u, b, T, U))
          );
        }),
        (J.prototype.WordRecognitionLanguage = function () {
          return Oe(Ca(this.Df));
        }),
        (J.prototype.WordDirection = function () {
          return Ga(this.Df);
        }),
        (J.prototype.WordIsFromDictionary = function () {
          return !!Ha(this.Df);
        }),
        (J.prototype.WordIsNumeric = function () {
          return !!Ua(this.Df);
        }),
        (J.prototype.HasBlamerInfo = function () {
          return !!Wa(this.Df);
        }),
        (J.prototype.HasTruthString = function () {
          return !!$a(this.Df);
        }),
        (J.prototype.EquivalentToTruth = function (t) {
          var i = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            !!za(i, t)
          );
        }),
        (J.prototype.WordTruthUTF8Text = function () {
          return Oe(Va(this.Df));
        }),
        (J.prototype.WordNormedUTF8Text = function () {
          return Oe(Ja(this.Df));
        }),
        (J.prototype.WordLattice = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), Oe(qa(i, t)));
        }),
        (J.prototype.SymbolIsSuperscript = function () {
          return !!Xa(this.Df);
        }),
        (J.prototype.SymbolIsSubscript = function () {
          return !!Ya(this.Df);
        }),
        (J.prototype.SymbolIsDropcap = function () {
          return !!Ka(this.Df);
        }),
        (J.prototype.__destroy__ = function () {
          Qa(this.Df);
        }));
      function Rn() {
        throw "cannot construct a TextlineOrder, no constructor in IDL";
      }
      ((Rn.prototype = Object.create(ee.prototype)),
        (Rn.prototype.constructor = Rn),
        (Rn.prototype.If = Rn),
        (Rn.Jf = {}),
        (e.TextlineOrder = Rn),
        (Rn.prototype.__destroy__ = function () {
          Za(this.Df);
        }));
      function An() {
        throw "cannot construct a ETEXT_DESC, no constructor in IDL";
      }
      ((An.prototype = Object.create(ee.prototype)),
        (An.prototype.constructor = An),
        (An.prototype.If = An),
        (An.Jf = {}),
        (e.ETEXT_DESC = An),
        (An.prototype.__destroy__ = function () {
          e_(this.Df);
        }));
      function ye() {
        throw "cannot construct a PageIterator, no constructor in IDL";
      }
      ((ye.prototype = Object.create(ee.prototype)),
        (ye.prototype.constructor = ye),
        (ye.prototype.If = ye),
        (ye.Jf = {}),
        (e.PageIterator = ye),
        (ye.prototype.Begin = function () {
          t_(this.Df);
        }),
        (ye.prototype.RestartParagraph = function () {
          n_(this.Df);
        }),
        (ye.prototype.IsWithinFirstTextlineOfParagraph = function () {
          return !!r_(this.Df);
        }),
        (ye.prototype.RestartRow = function () {
          o_(this.Df);
        }),
        (ye.prototype.Next = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!i_(i, t));
        }),
        (ye.prototype.IsAtBeginningOf = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!a_(i, t));
        }),
        (ye.prototype.IsAtFinalElement = function (t, i) {
          var a = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            !!__(a, t, i)
          );
        }),
        (ye.prototype.Cmp = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), s_(i, t));
        }),
        (ye.prototype.SetBoundingBoxComponents = function (t, i) {
          var a = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            f_(a, t, i));
        }),
        (ye.prototype.BoundingBox = function (t, i, a, c, u, b) {
          var T = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            b && typeof b == "object" && (b = b.Df),
            b === void 0 ? !!p_(T, t, i, a, c, u) : !!c_(T, t, i, a, c, u, b)
          );
        }),
        (ye.prototype.BoundingBoxInternal = function (t, i, a, c, u) {
          var b = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            !!d_(b, t, i, a, c, u)
          );
        }),
        (ye.prototype.Empty = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!u_(i, t));
        }),
        (ye.prototype.BlockType = function () {
          return l_(this.Df);
        }),
        (ye.prototype.BlockPolygon = function () {
          return te(h_(this.Df), me);
        }),
        (ye.prototype.GetBinaryImage = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), te(m_(i, t), z));
        }),
        (ye.prototype.GetImage = function (t, i, a, c, u) {
          var b = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            te(g_(b, t, i, a, c, u), z)
          );
        }),
        (ye.prototype.Baseline = function (t, i, a, c, u) {
          var b = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            !!b_(b, t, i, a, c, u)
          );
        }),
        (ye.prototype.Orientation = function (t, i, a, c) {
          var u = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            y_(u, t, i, a, c));
        }),
        (ye.prototype.ParagraphInfo = function (t, i, a, c) {
          var u = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            w_(u, t, i, a, c));
        }),
        (ye.prototype.__destroy__ = function () {
          D_(this.Df);
        }));
      function Ln() {
        throw "cannot construct a WritingDirection, no constructor in IDL";
      }
      ((Ln.prototype = Object.create(ee.prototype)),
        (Ln.prototype.constructor = Ln),
        (Ln.prototype.If = Ln),
        (Ln.Jf = {}),
        (e.WritingDirection = Ln),
        (Ln.prototype.__destroy__ = function () {
          x_(this.Df);
        }));
      function Nt(t) {
        (t && typeof t == "object" && (t = t.Df),
          (this.Df = T_(t)),
          (yn(Nt)[this.Df] = this));
      }
      ((Nt.prototype = Object.create(ee.prototype)),
        (Nt.prototype.constructor = Nt),
        (Nt.prototype.If = Nt),
        (Nt.Jf = {}),
        (e.WordChoiceIterator = Nt),
        (Nt.prototype.Next = function () {
          return !!I_(this.Df);
        }),
        (Nt.prototype.GetUTF8Text = function () {
          return Oe(v_(this.Df));
        }),
        (Nt.prototype.Confidence = function () {
          return E_(this.Df);
        }),
        (Nt.prototype.__destroy__ = function () {
          P_(this.Df);
        }));
      function Te() {
        throw "cannot construct a Box, no constructor in IDL";
      }
      ((Te.prototype = Object.create(ee.prototype)),
        (Te.prototype.constructor = Te),
        (Te.prototype.If = Te),
        (Te.Jf = {}),
        (e.Box = Te),
        (Te.prototype.get_x = Te.prototype.og =
          function () {
            return S_(this.Df);
          }),
        Object.defineProperty(Te.prototype, "x", { get: Te.prototype.og }),
        (Te.prototype.get_y = Te.prototype.pg =
          function () {
            return O_(this.Df);
          }),
        Object.defineProperty(Te.prototype, "y", { get: Te.prototype.pg }),
        (Te.prototype.get_w = Te.prototype.ng =
          function () {
            return k_(this.Df);
          }),
        Object.defineProperty(Te.prototype, "w", { get: Te.prototype.ng }),
        (Te.prototype.get_h = Te.prototype.mg =
          function () {
            return R_(this.Df);
          }),
        Object.defineProperty(Te.prototype, "h", { get: Te.prototype.mg }),
        (Te.prototype.get_refcount = Te.prototype.Vf =
          function () {
            return A_(this.Df);
          }),
        Object.defineProperty(Te.prototype, "refcount", {
          get: Te.prototype.Vf,
        }),
        (Te.prototype.__destroy__ = function () {
          L_(this.Df);
        }));
      function et(t, i, a) {
        (Ne(),
          (t = t && typeof t == "object" ? t.Df : he(t)),
          (i = i && typeof i == "object" ? i.Df : he(i)),
          a && typeof a == "object" && (a = a.Df),
          (this.Df = M_(t, i, a)),
          (yn(et)[this.Df] = this));
      }
      ((et.prototype = Object.create(ee.prototype)),
        (et.prototype.constructor = et),
        (et.prototype.If = et),
        (et.Jf = {}),
        (e.TessPDFRenderer = et),
        (et.prototype.BeginDocument = function (t) {
          var i = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            !!j_(i, t)
          );
        }),
        (et.prototype.AddImage = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!N_(i, t));
        }),
        (et.prototype.EndDocument = function () {
          return !!F_(this.Df);
        }),
        (et.prototype.happy = function () {
          return !!B_(this.Df);
        }),
        (et.prototype.file_extension = function () {
          return Oe(C_(this.Df));
        }),
        (et.prototype.title = et.prototype.title =
          function () {
            return Oe(G_(this.Df));
          }),
        (et.prototype.imagenum = function () {
          return H_(this.Df);
        }),
        (et.prototype.__destroy__ = function () {
          U_(this.Df);
        }));
      function wn() {
        throw "cannot construct a PixaPtr, no constructor in IDL";
      }
      ((wn.prototype = Object.create(ee.prototype)),
        (wn.prototype.constructor = wn),
        (wn.prototype.If = wn),
        (wn.Jf = {}),
        (e.PixaPtr = wn),
        (wn.prototype.__destroy__ = function () {
          W_(this.Df);
        }));
      function Ft() {
        throw "cannot construct a FloatPtr, no constructor in IDL";
      }
      ((Ft.prototype = Object.create(ee.prototype)),
        (Ft.prototype.constructor = Ft),
        (Ft.prototype.If = Ft),
        (Ft.Jf = {}),
        (e.FloatPtr = Ft),
        (Ft.prototype.__destroy__ = function () {
          $_(this.Df);
        }));
      function Bt(t) {
        (t && typeof t == "object" && (t = t.Df),
          (this.Df = z_(t)),
          (yn(Bt)[this.Df] = this));
      }
      ((Bt.prototype = Object.create(ee.prototype)),
        (Bt.prototype.constructor = Bt),
        (Bt.prototype.If = Bt),
        (Bt.Jf = {}),
        (e.ChoiceIterator = Bt),
        (Bt.prototype.Next = function () {
          return !!V_(this.Df);
        }),
        (Bt.prototype.GetUTF8Text = function () {
          return Oe(J_(this.Df));
        }),
        (Bt.prototype.Confidence = function () {
          return q_(this.Df);
        }),
        (Bt.prototype.__destroy__ = function () {
          X_(this.Df);
        }));
      function an() {
        throw "cannot construct a PixPtr, no constructor in IDL";
      }
      ((an.prototype = Object.create(ee.prototype)),
        (an.prototype.constructor = an),
        (an.prototype.If = an),
        (an.Jf = {}),
        (e.PixPtr = an),
        (an.prototype.__destroy__ = function () {
          Y_(this.Df);
        }));
      function Ct() {
        throw "cannot construct a UNICHARSET, no constructor in IDL";
      }
      ((Ct.prototype = Object.create(ee.prototype)),
        (Ct.prototype.constructor = Ct),
        (Ct.prototype.If = Ct),
        (Ct.Jf = {}),
        (e.UNICHARSET = Ct),
        (Ct.prototype.get_script_from_script_id = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), Oe(K_(i, t)));
        }),
        (Ct.prototype.get_script_id_from_name = function (t) {
          var i = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            Q_(i, t)
          );
        }),
        (Ct.prototype.get_script_table_size = function () {
          return Z_(this.Df);
        }),
        (Ct.prototype.__destroy__ = function () {
          es(this.Df);
        }));
      function en() {
        throw "cannot construct a IntPtr, no constructor in IDL";
      }
      ((en.prototype = Object.create(ee.prototype)),
        (en.prototype.constructor = en),
        (en.prototype.If = en),
        (en.Jf = {}),
        (e.IntPtr = en),
        (en.prototype.__destroy__ = function () {
          ts(this.Df);
        }));
      function Mn() {
        throw "cannot construct a Orientation, no constructor in IDL";
      }
      ((Mn.prototype = Object.create(ee.prototype)),
        (Mn.prototype.constructor = Mn),
        (Mn.prototype.If = Mn),
        (Mn.Jf = {}),
        (e.Orientation = Mn),
        (Mn.prototype.__destroy__ = function () {
          ns(this.Df);
        }));
      function ke() {
        throw "cannot construct a OSBestResult, no constructor in IDL";
      }
      ((ke.prototype = Object.create(ee.prototype)),
        (ke.prototype.constructor = ke),
        (ke.prototype.If = ke),
        (ke.Jf = {}),
        (e.OSBestResult = ke),
        (ke.prototype.get_orientation_id = ke.prototype.eh =
          function () {
            return rs(this.Df);
          }),
        Object.defineProperty(ke.prototype, "orientation_id", {
          get: ke.prototype.eh,
        }),
        (ke.prototype.get_script_id = ke.prototype.hh =
          function () {
            return os(this.Df);
          }),
        Object.defineProperty(ke.prototype, "script_id", {
          get: ke.prototype.hh,
        }),
        (ke.prototype.get_sconfidence = ke.prototype.gh =
          function () {
            return is(this.Df);
          }),
        Object.defineProperty(ke.prototype, "sconfidence", {
          get: ke.prototype.gh,
        }),
        (ke.prototype.get_oconfidence = ke.prototype.dh =
          function () {
            return as(this.Df);
          }),
        Object.defineProperty(ke.prototype, "oconfidence", {
          get: ke.prototype.dh,
        }),
        (ke.prototype.__destroy__ = function () {
          _s(this.Df);
        }));
      function re() {
        throw "cannot construct a Boxa, no constructor in IDL";
      }
      ((re.prototype = Object.create(ee.prototype)),
        (re.prototype.constructor = re),
        (re.prototype.If = re),
        (re.Jf = {}),
        (e.Boxa = re),
        (re.prototype.get_n = re.prototype.Zf =
          function () {
            return ss(this.Df);
          }),
        Object.defineProperty(re.prototype, "n", { get: re.prototype.Zf }),
        (re.prototype.get_nalloc = re.prototype.$f =
          function () {
            return fs(this.Df);
          }),
        Object.defineProperty(re.prototype, "nalloc", { get: re.prototype.$f }),
        (re.prototype.get_refcount = re.prototype.Vf =
          function () {
            return ps(this.Df);
          }),
        Object.defineProperty(re.prototype, "refcount", {
          get: re.prototype.Vf,
        }),
        (re.prototype.get_box = re.prototype.Wg =
          function () {
            return te(cs(this.Df), sn);
          }),
        Object.defineProperty(re.prototype, "box", { get: re.prototype.Wg }),
        (re.prototype.__destroy__ = function () {
          ds(this.Df);
        }));
      function Re() {
        throw "cannot construct a PixColormap, no constructor in IDL";
      }
      ((Re.prototype = Object.create(ee.prototype)),
        (Re.prototype.constructor = Re),
        (Re.prototype.If = Re),
        (Re.Jf = {}),
        (e.PixColormap = Re),
        (Re.prototype.get_array = Re.prototype.Ug =
          function () {
            return us(this.Df);
          }),
        Object.defineProperty(Re.prototype, "array", { get: Re.prototype.Ug }),
        (Re.prototype.get_depth = Re.prototype.ah =
          function () {
            return ls(this.Df);
          }),
        Object.defineProperty(Re.prototype, "depth", { get: Re.prototype.ah }),
        (Re.prototype.get_nalloc = Re.prototype.$f =
          function () {
            return hs(this.Df);
          }),
        Object.defineProperty(Re.prototype, "nalloc", { get: Re.prototype.$f }),
        (Re.prototype.get_n = Re.prototype.Zf =
          function () {
            return ms(this.Df);
          }),
        Object.defineProperty(Re.prototype, "n", { get: Re.prototype.Zf }),
        (Re.prototype.__destroy__ = function () {
          gs(this.Df);
        }));
      function me() {
        throw "cannot construct a Pta, no constructor in IDL";
      }
      ((me.prototype = Object.create(ee.prototype)),
        (me.prototype.constructor = me),
        (me.prototype.If = me),
        (me.Jf = {}),
        (e.Pta = me),
        (me.prototype.get_n = me.prototype.Zf =
          function () {
            return bs(this.Df);
          }),
        Object.defineProperty(me.prototype, "n", { get: me.prototype.Zf }),
        (me.prototype.get_nalloc = me.prototype.$f =
          function () {
            return ys(this.Df);
          }),
        Object.defineProperty(me.prototype, "nalloc", { get: me.prototype.$f }),
        (me.prototype.get_refcount = me.prototype.Vf =
          function () {
            return ws(this.Df);
          }),
        Object.defineProperty(me.prototype, "refcount", {
          get: me.prototype.Vf,
        }),
        (me.prototype.get_x = me.prototype.og =
          function () {
            return te(Ds(this.Df), Ft);
          }),
        Object.defineProperty(me.prototype, "x", { get: me.prototype.og }),
        (me.prototype.get_y = me.prototype.pg =
          function () {
            return te(xs(this.Df), Ft);
          }),
        Object.defineProperty(me.prototype, "y", { get: me.prototype.pg }),
        (me.prototype.__destroy__ = function () {
          Ts(this.Df);
        }));
      function z() {
        throw "cannot construct a Pix, no constructor in IDL";
      }
      ((z.prototype = Object.create(ee.prototype)),
        (z.prototype.constructor = z),
        (z.prototype.If = z),
        (z.Jf = {}),
        (e.Pix = z),
        (z.prototype.get_w = z.prototype.ng =
          function () {
            return Is(this.Df);
          }),
        Object.defineProperty(z.prototype, "w", { get: z.prototype.ng }),
        (z.prototype.get_h = z.prototype.mg =
          function () {
            return vs(this.Df);
          }),
        Object.defineProperty(z.prototype, "h", { get: z.prototype.mg }),
        (z.prototype.get_d = z.prototype.Zg =
          function () {
            return Es(this.Df);
          }),
        Object.defineProperty(z.prototype, "d", { get: z.prototype.Zg }),
        (z.prototype.get_spp = z.prototype.jh =
          function () {
            return Ps(this.Df);
          }),
        Object.defineProperty(z.prototype, "spp", { get: z.prototype.jh }),
        (z.prototype.get_wpl = z.prototype.mh =
          function () {
            return Ss(this.Df);
          }),
        Object.defineProperty(z.prototype, "wpl", { get: z.prototype.mh }),
        (z.prototype.get_refcount = z.prototype.Vf =
          function () {
            return Os(this.Df);
          }),
        Object.defineProperty(z.prototype, "refcount", { get: z.prototype.Vf }),
        (z.prototype.get_xres = z.prototype.nh =
          function () {
            return ks(this.Df);
          }),
        Object.defineProperty(z.prototype, "xres", { get: z.prototype.nh }),
        (z.prototype.get_yres = z.prototype.oh =
          function () {
            return Rs(this.Df);
          }),
        Object.defineProperty(z.prototype, "yres", { get: z.prototype.oh }),
        (z.prototype.get_informat = z.prototype.bh =
          function () {
            return As(this.Df);
          }),
        Object.defineProperty(z.prototype, "informat", { get: z.prototype.bh }),
        (z.prototype.get_special = z.prototype.ih =
          function () {
            return Ls(this.Df);
          }),
        Object.defineProperty(z.prototype, "special", { get: z.prototype.ih }),
        (z.prototype.get_text = z.prototype.kh =
          function () {
            return Oe(Ms(this.Df));
          }),
        Object.defineProperty(z.prototype, "text", { get: z.prototype.kh }),
        (z.prototype.get_colormap = z.prototype.Yg =
          function () {
            return te(js(this.Df), Re);
          }),
        Object.defineProperty(z.prototype, "colormap", { get: z.prototype.Yg }),
        (z.prototype.get_data = z.prototype.$g =
          function () {
            return Ns(this.Df);
          }),
        Object.defineProperty(z.prototype, "data", { get: z.prototype.$g }),
        (z.prototype.__destroy__ = function () {
          Fs(this.Df);
        }));
      function _n() {
        throw "cannot construct a DoublePtr, no constructor in IDL";
      }
      ((_n.prototype = Object.create(ee.prototype)),
        (_n.prototype.constructor = _n),
        (_n.prototype.If = _n),
        (_n.Jf = {}),
        (e.DoublePtr = _n),
        (_n.prototype.__destroy__ = function () {
          Bs(this.Df);
        }));
      function Dn() {
        throw "cannot construct a Dawg, no constructor in IDL";
      }
      ((Dn.prototype = Object.create(ee.prototype)),
        (Dn.prototype.constructor = Dn),
        (Dn.prototype.If = Dn),
        (Dn.Jf = {}),
        (e.Dawg = Dn),
        (Dn.prototype.__destroy__ = function () {
          Cs(this.Df);
        }));
      function sn() {
        throw "cannot construct a BoxPtr, no constructor in IDL";
      }
      ((sn.prototype = Object.create(ee.prototype)),
        (sn.prototype.constructor = sn),
        (sn.prototype.If = sn),
        (sn.Jf = {}),
        (e.BoxPtr = sn),
        (sn.prototype.__destroy__ = function () {
          Gs(this.Df);
        }));
      function G() {
        ((this.Df = Hs()), (yn(G)[this.Df] = this));
      }
      ((G.prototype = Object.create(ee.prototype)),
        (G.prototype.constructor = G),
        (G.prototype.If = G),
        (G.Jf = {}),
        (e.TessBaseAPI = G),
        (G.prototype.Version = function () {
          return Oe(Us(this.Df));
        }),
        (G.prototype.SetInputName = function (t) {
          var i = this.Df;
          (Ne(), (t = t && typeof t == "object" ? t.Df : he(t)), Ws(i, t));
        }),
        (G.prototype.GetInputName = function () {
          return Oe($s(this.Df));
        }),
        (G.prototype.SetInputImage = function (t) {
          var i = this.Df;
          (t && typeof t == "object" && (t = t.Df), zs(i, t));
        }),
        (G.prototype.GetInputImage = function () {
          return te(Vs(this.Df), z);
        }),
        (G.prototype.GetSourceYResolution = function () {
          return Js(this.Df);
        }),
        (G.prototype.GetDatapath = function () {
          return Oe(qs(this.Df));
        }),
        (G.prototype.SetOutputName = function (t) {
          var i = this.Df;
          (Ne(), (t = t && typeof t == "object" ? t.Df : he(t)), Xs(i, t));
        }),
        (G.prototype.SetVariable = G.prototype.SetVariable =
          function (t, i) {
            var a = this.Df;
            return (
              Ne(),
              (t = t && typeof t == "object" ? t.Df : he(t)),
              (i = i && typeof i == "object" ? i.Df : he(i)),
              !!Ys(a, t, i)
            );
          }),
        (G.prototype.SetDebugVariable = function (t, i) {
          var a = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            (i = i && typeof i == "object" ? i.Df : he(i)),
            !!Ks(a, t, i)
          );
        }),
        (G.prototype.GetIntVariable = function (t, i) {
          var a = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            i && typeof i == "object" && (i = i.Df),
            !!Qs(a, t, i)
          );
        }),
        (G.prototype.GetBoolVariable = function (t, i) {
          var a = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            i && typeof i == "object" && (i = i.Df),
            !!Zs(a, t, i)
          );
        }),
        (G.prototype.GetDoubleVariable = function (t, i) {
          var a = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            i && typeof i == "object" && (i = i.Df),
            !!ef(a, t, i)
          );
        }),
        (G.prototype.GetStringVariable = function (t) {
          var i = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            Oe(tf(i, t))
          );
        }),
        (G.prototype.Init = function (t, i, a, c) {
          a === void 0 && c !== void 0 && (a = 3);
          var u = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            (i = i && typeof i == "object" ? i.Df : he(i)),
            (c = c && typeof c == "object" ? c.Df : he(c)),
            a && typeof a == "object" && (a = a.Df),
            a === void 0 && c !== void 0
              ? ri(u, t, i, 3, c)
              : a === void 0
                ? of(u, t, i)
                : c === void 0
                  ? af(u, t, i, a)
                  : ri(u, t, i, a, c)
          );
        }),
        (G.prototype.GetInitLanguagesAsString = function () {
          return Oe(_f(this.Df));
        }),
        (G.prototype.InitForAnalysePage = function () {
          sf(this.Df);
        }),
        (G.prototype.SaveParameters = function () {
          nf(this.Df);
        }),
        (G.prototype.RestoreParameters = function () {
          rf(this.Df);
        }),
        (G.prototype.ReadConfigFile = function (t) {
          var i = this.Df;
          (Ne(), (t = t && typeof t == "object" ? t.Df : he(t)), ff(i, t));
        }),
        (G.prototype.ReadDebugConfigFile = function (t) {
          var i = this.Df;
          (Ne(), (t = t && typeof t == "object" ? t.Df : he(t)), pf(i, t));
        }),
        (G.prototype.SetPageSegMode = function (t) {
          var i = this.Df;
          (t && typeof t == "object" && (t = t.Df), cf(i, t));
        }),
        (G.prototype.GetPageSegMode = function () {
          return df(this.Df);
        }),
        (G.prototype.TesseractRect = function (t, i, a, c, u, b, T) {
          var U = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            b && typeof b == "object" && (b = b.Df),
            T && typeof T == "object" && (T = T.Df),
            Oe(uf(U, t, i, a, c, u, b, T))
          );
        }),
        (G.prototype.ClearAdaptiveClassifier = function () {
          lf(this.Df);
        }),
        (G.prototype.SetImage = function (t, i, a, c, u, b = 1, T = 0) {
          var U = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            i == null ? hf(U, t, b, T) : mf(U, t, i, a, c, u, b, T));
        }),
        (G.prototype.SetImageFile = function (t = 1, i = 0) {
          return gf(this.Df, t, i);
        }),
        (G.prototype.SetSourceResolution = function (t) {
          var i = this.Df;
          (t && typeof t == "object" && (t = t.Df), bf(i, t));
        }),
        (G.prototype.SetRectangle = function (t, i, a, c) {
          var u = this.Df;
          (t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            yf(u, t, i, a, c));
        }),
        (G.prototype.GetThresholdedImage = function () {
          return te(wf(this.Df), z);
        }),
        (G.prototype.WriteImage = function (t) {
          Df(this.Df, t);
        }),
        (G.prototype.GetRegions = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), te(If(i, t), re));
        }),
        (G.prototype.GetTextlines = function (t, i, a, c, u) {
          var b = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            te(
              a === void 0
                ? vf(b, t, i)
                : c === void 0
                  ? _emscripten_bind_TessBaseAPI_GetTextlines_3(b, t, i, a)
                  : u === void 0
                    ? _emscripten_bind_TessBaseAPI_GetTextlines_4(b, t, i, a, c)
                    : Ef(b, t, i, a, c, u),
              re,
            )
          );
        }),
        (G.prototype.GetStrips = function (t, i) {
          var a = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            te(Pf(a, t, i), re)
          );
        }),
        (G.prototype.GetWords = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), te(Sf(i, t), re));
        }),
        (G.prototype.GetConnectedComponents = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), te(Of(i, t), re));
        }),
        (G.prototype.GetComponentImages = function (t, i, a, c, u, b, T) {
          var U = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            u && typeof u == "object" && (u = u.Df),
            b && typeof b == "object" && (b = b.Df),
            T && typeof T == "object" && (T = T.Df),
            te(
              u === void 0
                ? kf(U, t, i, a, c)
                : b === void 0
                  ? _emscripten_bind_TessBaseAPI_GetComponentImages_5(
                      U,
                      t,
                      i,
                      a,
                      c,
                      u,
                    )
                  : T === void 0
                    ? _emscripten_bind_TessBaseAPI_GetComponentImages_6(
                        U,
                        t,
                        i,
                        a,
                        c,
                        u,
                        b,
                      )
                    : Rf(U, t, i, a, c, u, b, T),
              re,
            )
          );
        }),
        (G.prototype.GetThresholdedImageScaleFactor = function () {
          return Af(this.Df);
        }),
        (G.prototype.AnalyseLayout = function (t) {
          var i = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            te(t === void 0 ? Lf(i) : Mf(i, t), ye)
          );
        }),
        (G.prototype.Recognize = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), jf(i, t));
        }),
        (G.prototype.FindLines = function () {
          return xf(this.Df);
        }),
        (G.prototype.GetGradient = function () {
          return Tf(this.Df);
        }),
        (G.prototype.ProcessPages = function (t, i, a, c) {
          var u = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            (i = i && typeof i == "object" ? i.Df : he(i)),
            a && typeof a == "object" && (a = a.Df),
            c && typeof c == "object" && (c = c.Df),
            !!Nf(u, t, i, a, c)
          );
        }),
        (G.prototype.ProcessPage = function (t, i, a, c, u, b) {
          var T = this.Df;
          return (
            Ne(),
            t && typeof t == "object" && (t = t.Df),
            i && typeof i == "object" && (i = i.Df),
            (a = a && typeof a == "object" ? a.Df : he(a)),
            (c = c && typeof c == "object" ? c.Df : he(c)),
            u && typeof u == "object" && (u = u.Df),
            b && typeof b == "object" && (b = b.Df),
            !!Ff(T, t, i, a, c, u, b)
          );
        }),
        (G.prototype.GetIterator = function () {
          return te(Bf(this.Df), J);
        }),
        (G.prototype.GetUTF8Text = function () {
          var t = Cf(this.Df),
            i = t ? Se(C, t) : "";
          return (bn(t), i);
        }),
        (G.prototype.GetHOCRText = function (t) {
          var i = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            (i = (t = Gf(i, t)) ? Se(C, t) : ""),
            bn(t),
            i
          );
        }),
        (G.prototype.GetTSVText = function (t) {
          var i = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            (i = (t = Uf(i, t)) ? Se(C, t) : ""),
            bn(t),
            i
          );
        }),
        (G.prototype.GetJSONText = function (t) {
          var i = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            (i = (t = Hf(i, t)) ? Se(C, t) : ""),
            bn(t),
            i
          );
        }),
        (G.prototype.GetBoxText = function (t) {
          var i = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            (i = (t = Wf(i, t)) ? Se(C, t) : ""),
            bn(t),
            i
          );
        }),
        (G.prototype.GetUNLVText = function () {
          var t = $f(this.Df),
            i = t ? Se(C, t) : "";
          return (bn(t), i);
        }),
        (G.prototype.GetOsdText = function (t) {
          var i = this.Df;
          return (
            t && typeof t == "object" && (t = t.Df),
            (i = (t = zf(i, t)) ? Se(C, t) : ""),
            bn(t),
            i
          );
        }),
        (G.prototype.MeanTextConf = function () {
          return Vf(this.Df);
        }),
        (G.prototype.AllWordConfidences = function () {
          return te(Jf(this.Df), en);
        }),
        (G.prototype.AdaptToWordStr = function (t, i) {
          var a = this.Df;
          return (
            Ne(),
            t && typeof t == "object" && (t = t.Df),
            (i = i && typeof i == "object" ? i.Df : he(i)),
            !!_emscripten_bind_TessBaseAPI_AdaptToWordStr_2(a, t, i)
          );
        }),
        (G.prototype.Clear = function () {
          qf(this.Df);
        }),
        (G.prototype.End = function () {
          Xf(this.Df);
        }),
        (G.prototype.ClearPersistentCache = function () {
          Yf(this.Df);
        }),
        (G.prototype.IsValidWord = function (t) {
          var i = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            Kf(i, t)
          );
        }),
        (G.prototype.IsValidCharacter = function (t) {
          var i = this.Df;
          return (
            Ne(),
            (t = t && typeof t == "object" ? t.Df : he(t)),
            !!Qf(i, t)
          );
        }),
        (G.prototype.DetectOS = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), !!Zf(i, t));
        }),
        (G.prototype.GetUnichar = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), Oe(ep(i, t)));
        }),
        (G.prototype.GetDawg = function (t) {
          var i = this.Df;
          return (t && typeof t == "object" && (t = t.Df), te(tp(i, t), Dn));
        }),
        (G.prototype.NumDawgs = function () {
          return np(this.Df);
        }),
        (G.prototype.oem = function () {
          return rp(this.Df);
        }),
        (G.prototype.__destroy__ = function () {
          op(this.Df);
        }));
      function Qe() {
        ((this.Df = ip()), (yn(Qe)[this.Df] = this));
      }
      ((Qe.prototype = Object.create(ee.prototype)),
        (Qe.prototype.constructor = Qe),
        (Qe.prototype.If = Qe),
        (Qe.Jf = {}),
        (e.OSResults = Qe),
        (Qe.prototype.print_scores = function () {
          ap(this.Df);
        }),
        (Qe.prototype.get_best_result = Qe.prototype.Vg =
          function () {
            return te(_p(this.Df), ke);
          }),
        Object.defineProperty(Qe.prototype, "best_result", {
          get: Qe.prototype.Vg,
        }),
        (Qe.prototype.get_unicharset = Qe.prototype.lh =
          function () {
            return te(sp(this.Df), Ct);
          }),
        Object.defineProperty(Qe.prototype, "unicharset", {
          get: Qe.prototype.lh,
        }),
        (Qe.prototype.__destroy__ = function () {
          fp(this.Df);
        }));
      function Ie() {
        throw "cannot construct a Pixa, no constructor in IDL";
      }
      ((Ie.prototype = Object.create(ee.prototype)),
        (Ie.prototype.constructor = Ie),
        (Ie.prototype.If = Ie),
        (Ie.Jf = {}),
        (e.Pixa = Ie),
        (Ie.prototype.get_n = Ie.prototype.Zf =
          function () {
            return pp(this.Df);
          }),
        Object.defineProperty(Ie.prototype, "n", { get: Ie.prototype.Zf }),
        (Ie.prototype.get_nalloc = Ie.prototype.$f =
          function () {
            return cp(this.Df);
          }),
        Object.defineProperty(Ie.prototype, "nalloc", { get: Ie.prototype.$f }),
        (Ie.prototype.get_refcount = Ie.prototype.Vf =
          function () {
            return dp(this.Df);
          }),
        Object.defineProperty(Ie.prototype, "refcount", {
          get: Ie.prototype.Vf,
        }),
        (Ie.prototype.get_pix = Ie.prototype.fh =
          function () {
            return te(up(this.Df), an);
          }),
        Object.defineProperty(Ie.prototype, "pix", { get: Ie.prototype.fh }),
        (Ie.prototype.get_boxa = Ie.prototype.Xg =
          function () {
            return te(lp(this.Df), re);
          }),
        Object.defineProperty(Ie.prototype, "boxa", { get: Ie.prototype.Xg }),
        (Ie.prototype.__destroy__ = function () {
          hp(this.Df);
        }),
        (function () {
          function t() {
            ((e.RIL_BLOCK = mp()),
              (e.RIL_PARA = gp()),
              (e.RIL_TEXTLINE = bp()),
              (e.RIL_WORD = yp()),
              (e.RIL_SYMBOL = wp()),
              (e.OEM_TESSERACT_ONLY = Dp()),
              (e.OEM_LSTM_ONLY = xp()),
              (e.OEM_TESSERACT_LSTM_COMBINED = Tp()),
              (e.OEM_DEFAULT = Ip()),
              (e.OEM_COUNT = vp()),
              (e.WRITING_DIRECTION_LEFT_TO_RIGHT = Ep()),
              (e.WRITING_DIRECTION_RIGHT_TO_LEFT = Pp()),
              (e.WRITING_DIRECTION_TOP_TO_BOTTOM = Sp()),
              (e.PT_UNKNOWN = Op()),
              (e.PT_FLOWING_TEXT = kp()),
              (e.PT_HEADING_TEXT = Rp()),
              (e.PT_PULLOUT_TEXT = Ap()),
              (e.PT_EQUATION = Lp()),
              (e.PT_INLINE_EQUATION = Mp()),
              (e.PT_TABLE = jp()),
              (e.PT_VERTICAL_TEXT = Np()),
              (e.PT_CAPTION_TEXT = Fp()),
              (e.PT_FLOWING_IMAGE = Bp()),
              (e.PT_HEADING_IMAGE = Cp()),
              (e.PT_PULLOUT_IMAGE = Gp()),
              (e.PT_HORZ_LINE = Hp()),
              (e.PT_VERT_LINE = Up()),
              (e.PT_NOISE = Wp()),
              (e.PT_COUNT = $p()),
              (e.DIR_NEUTRAL = zp()),
              (e.DIR_LEFT_TO_RIGHT = Vp()),
              (e.DIR_RIGHT_TO_LEFT = Jp()),
              (e.DIR_MIX = qp()),
              (e.JUSTIFICATION_UNKNOWN = Xp()),
              (e.JUSTIFICATION_LEFT = Yp()),
              (e.JUSTIFICATION_CENTER = Kp()),
              (e.JUSTIFICATION_RIGHT = Qp()),
              (e.TEXTLINE_ORDER_LEFT_TO_RIGHT = Zp()),
              (e.TEXTLINE_ORDER_RIGHT_TO_LEFT = ec()),
              (e.TEXTLINE_ORDER_TOP_TO_BOTTOM = tc()),
              (e.ORIENTATION_PAGE_UP = nc()),
              (e.ORIENTATION_PAGE_RIGHT = rc()),
              (e.ORIENTATION_PAGE_DOWN = oc()),
              (e.ORIENTATION_PAGE_LEFT = ic()),
              (e.PSM_OSD_ONLY = ac()),
              (e.PSM_AUTO_OSD = _c()),
              (e.PSM_AUTO_ONLY = sc()),
              (e.PSM_AUTO = fc()),
              (e.PSM_SINGLE_COLUMN = pc()),
              (e.PSM_SINGLE_BLOCK_VERT_TEXT = cc()),
              (e.PSM_SINGLE_BLOCK = dc()),
              (e.PSM_SINGLE_LINE = uc()),
              (e.PSM_SINGLE_WORD = lc()),
              (e.PSM_CIRCLE_WORD = hc()),
              (e.PSM_SINGLE_CHAR = mc()),
              (e.PSM_SPARSE_TEXT = gc()),
              (e.PSM_SPARSE_TEXT_OSD = bc()),
              (e.PSM_RAW_LINE = yc()),
              (e.PSM_COUNT = wc()));
          }
          if (e.runtimeInitialized) t();
          else {
            var i = e.onRuntimeInitialized;
            e.onRuntimeInitialized = i
              ? function () {
                  (i.call(this), t());
                }
              : function () {
                  t();
                };
          }
        })(),
        (on.prototype.getValue = function (t) {
          return !!ln(this.Df + (t || 0), "i8");
        }),
        (en.prototype.getValue = function (t) {
          return ln(this.Df + 4 * (t || 0), "i32");
        }),
        (Ft.prototype.getValue = function (t) {
          return ln(this.Df + 4 * (t || 0), "float");
        }),
        (_n.prototype.getValue = function (t) {
          return ln(this.Df + 8 * (t || 0), "double");
        }),
        (sn.prototype.get =
          wn.prototype.get =
          an.prototype.get =
            function (t) {
              return ln(this.Df + 4 * (t || 0), "*");
            }));
      function Gt() {
        this.dg = {};
      }
      return (
        (Gt.prototype.wrap = function (t, i) {
          var a = oi(4);
          return (Pr(a, 0, "i32"), (this.dg[t] = te(a, i)));
        }),
        (Gt.prototype.bool = function (t) {
          return this.wrap(t, on);
        }),
        (Gt.prototype.i32 = function (t) {
          return this.wrap(t, en);
        }),
        (Gt.prototype.f32 = function (t) {
          return this.wrap(t, Ft);
        }),
        (Gt.prototype.f64 = function (t) {
          return (this.dg[t] = te(oi(8), _n));
        }),
        (Gt.prototype.peek = function () {
          var t = {},
            i;
          for (i in this.dg) t[i] = this.dg[i].getValue();
          return t;
        }),
        (Gt.prototype.get = function () {
          var t = {},
            i;
          for (i in this.dg)
            ((t[i] = this.dg[i].getValue()), bn(this.dg[i].Df));
          return t;
        }),
        (J.prototype.getBoundingBox = function (t) {
          var i = new Gt();
          return (
            this.BoundingBox(
              t,
              i.i32("x0"),
              i.i32("y0"),
              i.i32("x1"),
              i.i32("y1"),
            ),
            i.get()
          );
        }),
        (J.prototype.getBaseline = function (t) {
          var i = new Gt();
          return (
            (t = !!this.Baseline(
              t,
              i.i32("x0"),
              i.i32("y0"),
              i.i32("x1"),
              i.i32("y1"),
            )),
            (i = i.get()),
            (i.has_baseline = t),
            i
          );
        }),
        (J.prototype.getRowAttributes = function () {
          var t = new Gt();
          return (
            this.RowAttributes(
              t.f32("row_height"),
              t.f32("descenders"),
              t.f32("ascenders"),
            ),
            t.get()
          );
        }),
        (J.prototype.getWordFontAttributes = function () {
          var t = new Gt(),
            i = this.WordFontAttributes(
              t.bool("is_bold"),
              t.bool("is_italic"),
              t.bool("is_underlined"),
              t.bool("is_monospace"),
              t.bool("is_serif"),
              t.bool("is_smallcaps"),
              t.i32("pointsize"),
              t.i32("font_id"),
            );
          return ((t = t.get()), (t.font_name = i), t);
        }),
        (e.pointerHelper = Gt),
        Kt
          ? (r = e)
          : (r = new Promise((t, i) => {
              ((V = t), (W = i));
            })),
        r
      );
    };
  })();
  typeof Vc == "object" && typeof Ro == "object"
    ? ((Ro.exports = mi), (Ro.exports.default = mi))
    : typeof define == "function" && define.amd && define([], () => mi);
});
var _i = atob(document.getElementById("w").textContent.trim()),
  Tc = new Uint8Array(_i.length);
for (let o = 0; o < _i.length; o++) Tc[o] = _i.charCodeAt(o);
var pu = await new Response(
  new Blob([Tc]).stream().pipeThrough(new DecompressionStream("gzip")),
).arrayBuffer();
globalThis.$libmupdf_wasm_Module = { wasmBinary: new Uint8Array(pu) };
var zt = {};
_u(zt, {
  Buffer: () => yt,
  ColorSpace: () => Q,
  Device: () => ie,
  DisplayList: () => In,
  DisplayListDevice: () => So,
  Document: () => ge,
  DocumentWriter: () => $r,
  DrawDevice: () => Po,
  Font: () => ve,
  Image: () => it,
  Link: () => pn,
  LinkDestination: () => Dt,
  Matrix: () => dt,
  OutlineIterator: () => nn,
  PDFAnnotation: () => Ae,
  PDFDocument: () => ot,
  PDFGraftMap: () => mr,
  PDFObject: () => ze,
  PDFPage: () => at,
  PDFWidget: () => Pe,
  Page: () => mt,
  Path: () => vt,
  Pixmap: () => $t,
  Rect: () => Nn,
  Shade: () => qn,
  Stream: () => gr,
  StrokeState: () => rt,
  StructuredText: () => tn,
  Text: () => lt,
  default: () => Tu,
  disableICC: () => Oc,
  emptyStore: () => du,
  enableICC: () => Sc,
  installLoadFontFunction: () => Rc,
  memento: () => Pc,
  setLog: () => Ac,
  setUserCSS: () => kc,
  shrinkStore: () => uu,
});
var cu = async function (o = {}) {
    var n,
      r,
      e = o,
      f = new Promise((y, x) => {
        ((n = y), (r = x));
      }),
      p = typeof window == "object",
      d = typeof WorkerGlobalScope < "u",
      l =
        typeof process == "object" &&
        typeof process.versions == "object" &&
        typeof process.versions.node == "string" &&
        process.type != "renderer";
    if (l) {
      let { createRequire: y } = await import("module");
      var g = y(import.meta.url);
    }
    var w,
      D,
      I = "./this.program",
      E = (y, x) => {
        throw x;
      },
      N = import.meta.url,
      L = "";
    if (l) {
      var R = g("fs"),
        H = g("path");
      (N.startsWith("file:") &&
        (L = H.dirname(g("url").fileURLToPath(N)) + "/"),
        (D = (y) => ((y = Ge(y) ? new URL(y) : y), R.readFileSync(y))),
        (w = async (y, x = !0) => (
          (y = Ge(y) ? new URL(y) : y),
          R.readFileSync(y, x ? void 0 : "utf8")
        )),
        process.argv.length > 1 && (I = process.argv[1].replace(/\\/g, "/")),
        process.argv.slice(2),
        (E = (y, x) => {
          throw ((process.exitCode = y), x);
        }));
    } else if (p || d) {
      try {
        L = new URL(".", N).href;
      } catch {}
      (d &&
        (D = (y) => {
          var x = new XMLHttpRequest();
          return (
            x.open("GET", y, !1),
            (x.responseType = "arraybuffer"),
            x.send(null),
            new Uint8Array(x.response)
          );
        }),
        (w = async (y) => {
          if (Ge(y))
            return new Promise((S, M) => {
              var B = new XMLHttpRequest();
              (B.open("GET", y, !0),
                (B.responseType = "arraybuffer"),
                (B.onload = () => {
                  B.status == 200 || (B.status == 0 && B.response)
                    ? S(B.response)
                    : M(B.status);
                }),
                (B.onerror = M),
                B.send(null));
            });
          var x = await fetch(y, { credentials: "same-origin" });
          if (x.ok) return x.arrayBuffer();
          throw new Error(x.status + " : " + x.url);
        }));
    }
    var F,
      V,
      W,
      O,
      A,
      C,
      ae,
      v = console.log.bind(console),
      $ = console.error.bind(console),
      le = !1,
      Ue = !1,
      Ge = (y) => y.startsWith("file://");
    function Kt() {
      var y = V.buffer;
      (new Int8Array(y),
        new Int16Array(y),
        (e.HEAPU8 = W = new Uint8Array(y)),
        new Uint16Array(y),
        (e.HEAP32 = O = new Int32Array(y)),
        (e.HEAPU32 = A = new Uint32Array(y)),
        (e.HEAPF32 = new Float32Array(y)),
        (ae = new Float64Array(y)),
        (C = new BigInt64Array(y)),
        new BigUint64Array(y));
    }
    var or,
      be = 0,
      un = null;
    function io(y) {
      (e.onAbort?.(y),
        $((y = "Aborted(" + y + ")")),
        (le = !0),
        (y += ". Build with -sASSERTIONS for more info."),
        Ue && uo());
      var x = new WebAssembly.RuntimeError(y);
      throw (r(x), x);
    }
    function zo() {
      return e.locateFile
        ? ((y = "mupdf-wasm.wasm"), e.locateFile ? e.locateFile(y, L) : L + y)
        : new URL("mupdf-wasm.wasm", import.meta.url).href;
      var y;
    }
    async function Vo(y) {
      if (!F)
        try {
          var x = await w(y);
          return new Uint8Array(x);
        } catch {}
      return (function (S) {
        if (S == or && F) return new Uint8Array(F);
        if (D) return D(S);
        throw "both async and sync fetching of the wasm failed";
      })(y);
    }
    async function Jo(y, x, S) {
      if (
        !y &&
        typeof WebAssembly.instantiateStreaming == "function" &&
        !Ge(x) &&
        !l
      )
        try {
          var M = fetch(x, { credentials: "same-origin" });
          return await WebAssembly.instantiateStreaming(M, S);
        } catch (B) {
          ($(`wasm streaming compile failed: ${B}`),
            $("falling back to ArrayBuffer instantiation"));
        }
      return (async function (B, k) {
        try {
          var Z = await Vo(B);
          return await WebAssembly.instantiate(Z, k);
        } catch (de) {
          ($(`failed to asynchronously prepare wasm: ${de}`), io(de));
        }
      })(x, S);
    }
    class ao {
      name = "ExitStatus";
      constructor(x) {
        ((this.message = `Program terminated with exit(${x})`),
          (this.status = x));
      }
    }
    var vr = (y) => {
        for (; y.length > 0;) y.shift()(e);
      },
      Er = [],
      qo = (y) => Er.push(y),
      ln = [],
      _o = (y) => ln.push(y),
      Pr = !0,
      Sr = new TextDecoder(),
      Se = (y, x) => {
        if (!y) return "";
        for (var S = y + x, M = y; !(M >= S) && W[M];) ++M;
        return Sr.decode(W.subarray(y, M));
      },
      Oe = { varargs: void 0, getStr: (y) => Se(y) },
      ir = (y) =>
        y < -9007199254740992 || y > 9007199254740992 ? NaN : Number(y),
      hn = (y, x, S) =>
        ((M, B, k, Z) => {
          if (!(Z > 0)) return 0;
          for (var de = k, We = k + Z - 1, At = 0; At < M.length; ++At) {
            var je = M.charCodeAt(At);
            if (
              (je >= 55296 &&
                je <= 57343 &&
                (je =
                  (65536 + ((1023 & je) << 10)) | (1023 & M.charCodeAt(++At))),
              je <= 127)
            ) {
              if (k >= We) break;
              B[k++] = je;
            } else if (je <= 2047) {
              if (k + 1 >= We) break;
              ((B[k++] = 192 | (je >> 6)), (B[k++] = 128 | (63 & je)));
            } else if (je <= 65535) {
              if (k + 2 >= We) break;
              ((B[k++] = 224 | (je >> 12)),
                (B[k++] = 128 | ((je >> 6) & 63)),
                (B[k++] = 128 | (63 & je)));
            } else {
              if (k + 3 >= We) break;
              ((B[k++] = 240 | (je >> 18)),
                (B[k++] = 128 | ((je >> 12) & 63)),
                (B[k++] = 128 | ((je >> 6) & 63)),
                (B[k++] = 128 | (63 & je)));
            }
          }
          return ((B[k] = 0), k - de);
        })(y, W, x, S),
      so = () => Date.now(),
      Tt = [],
      Or = (y, x, S) => {
        var M = ((B, k) => {
          var Z;
          for (Tt.length = 0; (Z = W[B++]);) {
            var de = Z != 105;
            ((k += (de &= Z != 112) && k % 8 ? 4 : 0),
              Tt.push(
                Z == 112
                  ? A[k >> 2]
                  : Z == 106
                    ? C[k >> 3]
                    : Z == 105
                      ? O[k >> 2]
                      : ae[k >> 3],
              ),
              (k += de ? 8 : 4));
          }
          return Tt;
        })(x, S);
        return Rr[y](...M);
      },
      Pn = (y, x) => Math.ceil(y / x) * x,
      Hn = (y) => {
        var x = ((y - V.buffer.byteLength + 65535) / 65536) | 0;
        try {
          return (V.grow(x), Kt(), 1);
        } catch {}
      },
      Qt = {},
      Un = () => {
        if (!Un.strings) {
          var y = {
            USER: "web_user",
            LOGNAME: "web_user",
            PATH: "/",
            PWD: "/",
            HOME: "/home/web_user",
            LANG:
              (
                (typeof navigator == "object" &&
                  navigator.languages &&
                  navigator.languages[0]) ||
                "C"
              ).replace("-", "_") + ".UTF-8",
            _: I || "./this.program",
          };
          for (var x in Qt) Qt[x] === void 0 ? delete y[x] : (y[x] = Qt[x]);
          var S = [];
          for (var x in y) S.push(`${x}=${y[x]}`);
          Un.strings = S;
        }
        return Un.strings;
      },
      fo = (y) => {
        for (var x = 0, S = 0; S < y.length; ++S) {
          var M = y.charCodeAt(S);
          M <= 127
            ? x++
            : M <= 2047
              ? (x += 2)
              : M >= 55296 && M <= 57343
                ? ((x += 4), ++S)
                : (x += 3);
        }
        return x;
      },
      po = (y) => {
        (Pr || (e.onExit?.(y), (le = !0)), E(y, new ao(y)));
      },
      ar = (y, x) => {
        po(y);
      },
      co = [null, [], []],
      kr = (y, x) => {
        var S = co[y];
        x === 0 || x === 10
          ? ((y === 1 ? v : $)(
              ((M, B = 0, k = NaN) => {
                for (var Z = B + k, de = B; M[de] && !(de >= Z);) ++de;
                return Sr.decode(
                  M.buffer ? M.subarray(B, de) : new Uint8Array(M.slice(B, de)),
                );
              })(S),
            ),
            (S.length = 0))
          : S.push(x);
      };
    (e.noExitRuntime && (Pr = e.noExitRuntime),
      e.print && (v = e.print),
      e.printErr && ($ = e.printErr),
      e.wasmBinary && (F = e.wasmBinary),
      e.arguments && e.arguments,
      e.thisProgram && (I = e.thisProgram),
      (e.UTF8ToString = Se),
      (e.stringToUTF8 = hn),
      (e.lengthBytesUTF8 = fo));
    var Rr = {
        6168464: () => {
          throw "TRYLATER";
        },
        6168486: () => {
          throw "ABORT";
        },
        6168505: (y) => {
          throw new Error(Se(y));
        },
        6168544: () => {
          throw new Error("Cannot create MuPDF context!");
        },
        6168597: (y, x, S, M, B, k, Z) => {
          globalThis.$libmupdf_text_walk.begin_span(y, x, S, M, B, k, Z);
        },
        6168671: (y, x, S, M, B, k, Z, de) => {
          globalThis.$libmupdf_text_walk.show_glyph(y, x, S, M, B, k, Z, de);
        },
        6168749: (y) => {
          globalThis.$libmupdf_text_walk.end_span(y);
        },
        6168797: (y, x, S, M) =>
          globalThis.$libmupdf_load_font_file(y, x, S, M),
        6168860: (y, x, S, M) => globalThis.$libmupdf_stm_read(y, x, S, M),
        6168918: (y) => {
          globalThis.$libmupdf_stm_close(y);
        },
        6168958: (y, x, S, M) => globalThis.$libmupdf_stm_seek(y, x, S, M),
        6169016: (y, x, S) => {
          globalThis.$libmupdf_path_walk.moveto(y, x, S);
        },
        6169070: (y, x, S) => {
          globalThis.$libmupdf_path_walk.lineto(y, x, S);
        },
        6169124: (y, x, S, M, B, k, Z) => {
          globalThis.$libmupdf_path_walk.curveto(y, x, S, M, B, k, Z);
        },
        6169195: (y) => {
          globalThis.$libmupdf_path_walk.closepath(y);
        },
        6169244: (y) => {
          globalThis.$libmupdf_log_error(y);
        },
        6169283: (y) => {
          globalThis.$libmupdf_log_warning(y);
        },
        6169324: (y) => {
          globalThis.$libmupdf_device.close_device(y);
        },
        6169373: (y) => {
          globalThis.$libmupdf_device.drop_device(y);
        },
        6169421: (y, x, S, M, B, k, Z, de) => {
          globalThis.$libmupdf_device.fill_path(y, x, S, M, B, k, Z, de);
        },
        6169495: (y, x, S, M, B, k, Z, de) => {
          globalThis.$libmupdf_device.stroke_path(y, x, S, M, B, k, Z, de);
        },
        6169571: (y, x, S, M) => {
          globalThis.$libmupdf_device.clip_path(y, x, S, M);
        },
        6169629: (y, x, S, M) => {
          globalThis.$libmupdf_device.clip_stroke_path(y, x, S, M);
        },
        6169694: (y, x, S, M, B, k, Z) => {
          globalThis.$libmupdf_device.fill_text(y, x, S, M, B, k, Z);
        },
        6169764: (y, x, S, M, B, k, Z, de) => {
          globalThis.$libmupdf_device.stroke_text(y, x, S, M, B, k, Z, de);
        },
        6169840: (y, x, S) => {
          globalThis.$libmupdf_device.clip_text(y, x, S);
        },
        6169894: (y, x, S, M) => {
          globalThis.$libmupdf_device.clip_stroke_text(y, x, S, M);
        },
        6169959: (y, x, S) => {
          globalThis.$libmupdf_device.ignore_text(y, x, S);
        },
        6170015: (y, x, S, M) => {
          globalThis.$libmupdf_device.fill_shade(y, x, S, M);
        },
        6170074: (y, x, S, M) => {
          globalThis.$libmupdf_device.fill_image(y, x, S, M);
        },
        6170133: (y, x, S, M, B, k, Z) => {
          globalThis.$libmupdf_device.fill_image_mask(y, x, S, M, B, k, Z);
        },
        6170209: (y, x, S) => {
          globalThis.$libmupdf_device.clip_image_mask(y, x, S);
        },
        6170269: (y) => {
          globalThis.$libmupdf_device.pop_clip(y);
        },
        6170314: (y, x, S, M, B, k) => {
          globalThis.$libmupdf_device.begin_mask(y, x, S, M, B, k);
        },
        6170381: (y, x) => {
          globalThis.$libmupdf_device.end_mask(y, x);
        },
        6170430: (y, x, S, M, B, k, Z) => {
          globalThis.$libmupdf_device.begin_group(y, x, S, M, B, k, Z);
        },
        6170502: (y) => {
          globalThis.$libmupdf_device.end_group(y);
        },
        6170548: (y, x, S, M, B, k, Z) =>
          globalThis.$libmupdf_device.begin_tile(y, x, S, M, B, k, Z),
        6170626: (y) => {
          globalThis.$libmupdf_device.end_tile(y);
        },
        6170671: (y, x) => {
          globalThis.$libmupdf_device.begin_layer(y, x);
        },
        6170723: (y) => {
          globalThis.$libmupdf_device.end_layer(y);
        },
      },
      mn = {
        g: function (y, x, S) {
          return ((Oe.varargs = S), 0);
        },
        v: function (y, x) {
          x = ir(x);
        },
        u: function (y, x, S) {
          return ((Oe.varargs = S), 0);
        },
        f: function (y, x, S, M) {
          Oe.varargs = M;
        },
        t: (y) => {},
        e: (y, x, S) => {},
        n: () => io(""),
        m: function (y, x) {
          y = ir(y);
          var S = new Date(1e3 * y);
          ((O[x >> 2] = S.getUTCSeconds()),
            (O[(x + 4) >> 2] = S.getUTCMinutes()),
            (O[(x + 8) >> 2] = S.getUTCHours()),
            (O[(x + 12) >> 2] = S.getUTCDate()),
            (O[(x + 16) >> 2] = S.getUTCMonth()),
            (O[(x + 20) >> 2] = S.getUTCFullYear() - 1900),
            (O[(x + 24) >> 2] = S.getUTCDay()));
          var M = Date.UTC(S.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
            B = ((S.getTime() - M) / 864e5) | 0;
          O[(x + 28) >> 2] = B;
        },
        l: function (y) {
          var x = (() => {
            var S = Date.UTC(
                O[(y + 20) >> 2] + 1900,
                O[(y + 16) >> 2],
                O[(y + 12) >> 2],
                O[(y + 8) >> 2],
                O[(y + 4) >> 2],
                O[y >> 2],
                0,
              ),
              M = new Date(S);
            O[(y + 24) >> 2] = M.getUTCDay();
            var B = Date.UTC(M.getUTCFullYear(), 0, 1, 0, 0, 0, 0),
              k = ((M.getTime() - B) / 864e5) | 0;
            return ((O[(y + 28) >> 2] = k), M.getTime() / 1e3);
          })();
          return BigInt(x);
        },
        k: (y, x, S, M) => {
          var B = new Date().getFullYear(),
            k = new Date(B, 0, 1),
            Z = new Date(B, 6, 1),
            de = k.getTimezoneOffset(),
            We = Z.getTimezoneOffset(),
            At = Math.max(de, We);
          ((A[y >> 2] = 60 * At), (O[x >> 2] = +(de != We)));
          var je = (lo) => {
              var Mr = lo >= 0 ? "-" : "+",
                _r = Math.abs(lo);
              return `UTC${Mr}${String(Math.floor(_r / 60)).padStart(2, "0")}${String(_r % 60).padStart(2, "0")}`;
            },
            Ar = je(de),
            Lr = je(We);
          We < de
            ? (hn(Ar, S, 17), hn(Lr, M, 17))
            : (hn(Ar, M, 17), hn(Lr, S, 17));
        },
        s: function (y, x, S) {
          if (((x = ir(x)), !((M = y) >= 0 && M <= 3))) return 28;
          var M, B;
          B = y === 0 ? so() : performance.now();
          var k = Math.round(1e3 * B * 1e3);
          return ((C[S >> 3] = BigInt(k)), 0);
        },
        a: (y, x, S) => Or(y, x, S),
        j: (y, x, S) => Or(y, x, S),
        i: so,
        h: (y) => {
          var x = W.length,
            S = 2147483648;
          if ((y >>>= 0) > S) return !1;
          for (var M = 1; M <= 4; M *= 2) {
            var B = x * (1 + 0.2 / M);
            B = Math.min(B, y + 100663296);
            var k = Math.min(S, Pn(Math.max(y, B), 65536));
            if (Hn(k)) return !0;
          }
          return !1;
        },
        r: (y, x) => {
          var S = 0,
            M = 0;
          for (var B of Un()) {
            var k = x + S;
            ((A[(y + M) >> 2] = k), (S += hn(B, k, 1 / 0) + 1), (M += 4));
          }
          return 0;
        },
        q: (y, x) => {
          var S = Un();
          A[y >> 2] = S.length;
          var M = 0;
          for (var B of S) M += fo(B) + 1;
          return ((A[x >> 2] = M), 0);
        },
        b: ar,
        d: (y) => 52,
        p: (y, x, S, M) => 52,
        o: function (y, x, S, M) {
          return ((x = ir(x)), 70);
        },
        c: (y, x, S, M) => {
          for (var B = 0, k = 0; k < S; k++) {
            var Z = A[x >> 2],
              de = A[(x + 4) >> 2];
            x += 8;
            for (var We = 0; We < de; We++) kr(y, W[Z + We]);
            B += de;
          }
          return ((A[M >> 2] = B), 0);
        },
      },
      s = await (async function () {
        function y(M, B) {
          return (
            (s = M.exports),
            (V = s.w),
            Kt(),
            (function () {
              if ((be--, e.monitorRunDependencies?.(be), be == 0 && un)) {
                var k = un;
                ((un = null), k());
              }
            })(),
            s
          );
        }
        (be++, e.monitorRunDependencies?.(be));
        var x = { a: mn };
        if (e.instantiateWasm)
          return new Promise((M, B) => {
            e.instantiateWasm(x, (k, Z) => {
              M(y(k));
            });
          });
        or ??= zo();
        try {
          var S = (function (M) {
            return y(M.instance);
          })(await Jo(F, or, x));
          return S;
        } catch (M) {
          return (r(M), Promise.reject(M));
        }
      })(),
      uo =
        (s.x,
        (e._wasm_init_context = s.y),
        (e._wasm_malloc = s.z),
        (e._wasm_free = s.A),
        (e._wasm_enable_icc = s.B),
        (e._wasm_disable_icc = s.C),
        (e._wasm_set_user_css = s.D),
        (e._wasm_empty_store = s.E),
        (e._wasm_shrink_store = s.F),
        (e._wasm_Memento_checkAllMemory = s.G),
        (e._wasm_Memento_listBlocks = s.H),
        (e._wasm_keep_buffer = s.I),
        (e._wasm_drop_buffer = s.J),
        (e._wasm_keep_stream = s.K),
        (e._wasm_drop_stream = s.L),
        (e._wasm_keep_colorspace = s.M),
        (e._wasm_drop_colorspace = s.N),
        (e._wasm_keep_pixmap = s.O),
        (e._wasm_drop_pixmap = s.P),
        (e._wasm_keep_font = s.Q),
        (e._wasm_drop_font = s.R),
        (e._wasm_keep_stroke_state = s.S),
        (e._wasm_drop_stroke_state = s.T),
        (e._wasm_keep_image = s.U),
        (e._wasm_drop_image = s.V),
        (e._wasm_keep_shade = s.W),
        (e._wasm_drop_shade = s.X),
        (e._wasm_keep_path = s.Y),
        (e._wasm_drop_path = s.Z),
        (e._wasm_keep_text = s._),
        (e._wasm_drop_text = s.$),
        (e._wasm_keep_device = s.aa),
        (e._wasm_drop_device = s.ba),
        (e._wasm_keep_display_list = s.ca),
        (e._wasm_drop_display_list = s.da),
        (e._wasm_drop_stext_page = s.ea),
        (e._wasm_drop_document_writer = s.fa),
        (e._wasm_drop_outline_iterator = s.ga),
        (e._wasm_keep_document = s.ha),
        (e._wasm_drop_document = s.ia),
        (e._wasm_keep_page = s.ja),
        (e._wasm_drop_page = s.ka),
        (e._wasm_keep_link = s.la),
        (e._wasm_drop_link = s.ma),
        (e._wasm_keep_outline = s.na),
        (e._wasm_drop_outline = s.oa),
        (e._wasm_pdf_keep_annot = s.pa),
        (e._wasm_pdf_drop_annot = s.qa),
        (e._wasm_pdf_keep_obj = s.ra),
        (e._wasm_pdf_drop_obj = s.sa),
        (e._wasm_pdf_keep_graft_map = s.ta),
        (e._wasm_pdf_drop_graft_map = s.ua),
        (e._wasm_buffer_get_data = s.va),
        (e._wasm_buffer_get_len = s.wa),
        (e._wasm_colorspace_get_type = s.xa),
        (e._wasm_colorspace_get_n = s.ya),
        (e._wasm_colorspace_get_name = s.za),
        (e._wasm_pixmap_get_w = s.Aa),
        (e._wasm_pixmap_get_h = s.Ba),
        (e._wasm_pixmap_get_x = s.Ca),
        (e._wasm_pixmap_get_y = s.Da),
        (e._wasm_pixmap_get_n = s.Ea),
        (e._wasm_pixmap_get_stride = s.Fa),
        (e._wasm_pixmap_get_alpha = s.Ga),
        (e._wasm_pixmap_get_xres = s.Ha),
        (e._wasm_pixmap_get_yres = s.Ia),
        (e._wasm_pixmap_get_colorspace = s.Ja),
        (e._wasm_pixmap_get_samples = s.Ka),
        (e._wasm_pixmap_set_xres = s.La),
        (e._wasm_pixmap_set_yres = s.Ma),
        (e._wasm_font_get_name = s.Na),
        (e._wasm_stroke_state_get_start_cap = s.Oa),
        (e._wasm_stroke_state_set_start_cap = s.Pa),
        (e._wasm_stroke_state_get_dash_cap = s.Qa),
        (e._wasm_stroke_state_set_dash_cap = s.Ra),
        (e._wasm_stroke_state_get_end_cap = s.Sa),
        (e._wasm_stroke_state_set_end_cap = s.Ta),
        (e._wasm_stroke_state_get_linejoin = s.Ua),
        (e._wasm_stroke_state_set_linejoin = s.Va),
        (e._wasm_stroke_state_get_linewidth = s.Wa),
        (e._wasm_stroke_state_set_linewidth = s.Xa),
        (e._wasm_stroke_state_get_miterlimit = s.Ya),
        (e._wasm_stroke_state_set_miterlimit = s.Za),
        (e._wasm_stroke_state_get_dash_phase = s._a),
        (e._wasm_stroke_state_set_dash_phase = s.$a),
        (e._wasm_stroke_state_get_dash_len = s.ab),
        (e._wasm_image_get_w = s.bb),
        (e._wasm_image_get_h = s.cb),
        (e._wasm_image_get_n = s.db),
        (e._wasm_image_get_bpc = s.eb),
        (e._wasm_image_get_xres = s.fb),
        (e._wasm_image_get_yres = s.gb),
        (e._wasm_image_get_imagemask = s.hb),
        (e._wasm_image_get_colorspace = s.ib),
        (e._wasm_image_get_mask = s.jb),
        (e._wasm_outline_get_title = s.kb),
        (e._wasm_outline_get_uri = s.lb),
        (e._wasm_outline_get_next = s.mb),
        (e._wasm_outline_get_down = s.nb),
        (e._wasm_outline_get_is_open = s.ob),
        (e._wasm_outline_item_get_title = s.pb),
        (e._wasm_outline_item_get_uri = s.qb),
        (e._wasm_outline_item_get_is_open = s.rb),
        (e._wasm_link_get_rect = s.sb),
        (e._wasm_link_get_uri = s.tb),
        (e._wasm_link_get_next = s.ub),
        (e._wasm_stext_page_get_mediabox = s.vb),
        (e._wasm_stext_page_get_first_block = s.wb),
        (e._wasm_stext_block_get_next = s.xb),
        (e._wasm_stext_block_get_type = s.yb),
        (e._wasm_stext_block_get_bbox = s.zb),
        (e._wasm_stext_block_get_first_line = s.Ab),
        (e._wasm_stext_block_get_transform = s.Bb),
        (e._wasm_stext_block_get_image = s.Cb),
        (e._wasm_stext_block_get_v_flags = s.Db),
        (e._wasm_stext_block_get_v_argb = s.Eb),
        (e._wasm_stext_line_get_next = s.Fb),
        (e._wasm_stext_line_get_wmode = s.Gb),
        (e._wasm_stext_line_get_dir = s.Hb),
        (e._wasm_stext_line_get_bbox = s.Ib),
        (e._wasm_stext_line_get_first_char = s.Jb),
        (e._wasm_stext_char_get_next = s.Kb),
        (e._wasm_stext_char_get_c = s.Lb),
        (e._wasm_stext_char_get_origin = s.Mb),
        (e._wasm_stext_char_get_quad = s.Nb),
        (e._wasm_stext_char_get_size = s.Ob),
        (e._wasm_stext_char_get_font = s.Pb),
        (e._wasm_stext_char_get_argb = s.Qb),
        (e._wasm_stext_char_get_bidi = s.Rb),
        (e._wasm_link_dest_get_chapter = s.Sb),
        (e._wasm_link_dest_get_page = s.Tb),
        (e._wasm_link_dest_get_type = s.Ub),
        (e._wasm_link_dest_get_x = s.Vb),
        (e._wasm_link_dest_get_y = s.Wb),
        (e._wasm_link_dest_get_w = s.Xb),
        (e._wasm_link_dest_get_h = s.Yb),
        (e._wasm_link_dest_get_zoom = s.Zb),
        (e._wasm_pdf_layer_config_ui_get_text = s._b),
        (e._wasm_pdf_layer_config_ui_get_depth = s.$b),
        (e._wasm_pdf_layer_config_ui_get_type = s.ac),
        (e._wasm_pdf_layer_config_ui_get_selected = s.bc),
        (e._wasm_pdf_layer_config_ui_get_locked = s.cc),
        (e._wasm_pdf_filespec_params_get_filename = s.dc),
        (e._wasm_pdf_filespec_params_get_mimetype = s.ec),
        (e._wasm_pdf_filespec_params_get_size = s.fc),
        (e._wasm_pdf_filespec_params_get_created = s.gc),
        (e._wasm_pdf_filespec_params_get_modified = s.hc),
        (e._wasm_pdf_page_get_obj = s.ic),
        (e._wasm_new_buffer = s.jc),
        (e._wasm_new_buffer_from_data = s.kc),
        (e._wasm_append_string = s.lc),
        (e._wasm_append_byte = s.mc),
        (e._wasm_append_buffer = s.nc),
        (e._wasm_slice_buffer = s.oc),
        (e._wasm_string_from_buffer = s.pc),
        (e._wasm_device_gray = s.qc),
        (e._wasm_device_rgb = s.rc),
        (e._wasm_device_bgr = s.sc),
        (e._wasm_device_cmyk = s.tc),
        (e._wasm_device_lab = s.uc),
        (e._wasm_new_icc_colorspace = s.vc),
        (e._wasm_new_stroke_state = s.wc),
        (e._wasm_stroke_state_get_dash_item = s.xc),
        (e._wasm_stroke_state_set_dash_item = s.yc),
        (e._wasm_new_base14_font = s.zc),
        (e._wasm_new_cjk_font = s.Ac),
        (e._wasm_new_font_from_buffer = s.Bc),
        (e._wasm_encode_character = s.Cc),
        (e._wasm_advance_glyph = s.Dc),
        (e._wasm_font_is_monospaced = s.Ec),
        (e._wasm_font_is_serif = s.Fc),
        (e._wasm_font_is_bold = s.Gc),
        (e._wasm_font_is_italic = s.Hc),
        (e._wasm_new_image_from_pixmap = s.Ic),
        (e._wasm_new_image_from_buffer = s.Jc),
        (e._wasm_get_pixmap_from_image = s.Kc),
        (e._wasm_new_pixmap_from_page = s.Lc),
        (e._wasm_new_pixmap_from_page_contents = s.Mc),
        (e._wasm_pdf_new_pixmap_from_page_with_usage = s.Nc),
        (e._wasm_pdf_new_pixmap_from_page_contents_with_usage = s.Oc),
        (e._wasm_new_pixmap_with_bbox = s.Pc),
        (e._wasm_clear_pixmap = s.Qc),
        (e._wasm_clear_pixmap_with_value = s.Rc),
        (e._wasm_invert_pixmap = s.Sc),
        (e._wasm_invert_pixmap_luminance = s.Tc),
        (e._wasm_gamma_pixmap = s.Uc),
        (e._wasm_tint_pixmap = s.Vc),
        (e._wasm_new_buffer_from_pixmap_as_png = s.Wc),
        (e._wasm_new_buffer_from_pixmap_as_pam = s.Xc),
        (e._wasm_new_buffer_from_pixmap_as_psd = s.Yc),
        (e._wasm_new_buffer_from_pixmap_as_jpeg = s.Zc),
        (e._wasm_convert_pixmap = s._c),
        (e._wasm_warp_pixmap = s.$c),
        (e._wasm_bound_shade = s.ad),
        (e._wasm_new_display_list = s.bd),
        (e._wasm_bound_display_list = s.cd),
        (e._wasm_run_display_list = s.dd),
        (e._wasm_new_pixmap_from_display_list = s.ed),
        (e._wasm_new_stext_page_from_display_list = s.fd),
        (e._wasm_search_display_list = s.gd),
        (e._wasm_new_path = s.hd),
        (e._wasm_moveto = s.id),
        (e._wasm_lineto = s.jd),
        (e._wasm_curveto = s.kd),
        (e._wasm_curvetov = s.ld),
        (e._wasm_curvetoy = s.md),
        (e._wasm_closepath = s.nd),
        (e._wasm_rectto = s.od),
        (e._wasm_transform_path = s.pd),
        (e._wasm_bound_path = s.qd),
        (e._wasm_new_text = s.rd),
        (e._wasm_bound_text = s.sd),
        (e._wasm_show_glyph = s.td),
        (e._wasm_show_string = s.ud),
        (e._wasm_new_draw_device = s.vd),
        (e._wasm_new_display_list_device = s.wd),
        (e._wasm_close_device = s.xd),
        (e._wasm_fill_path = s.yd),
        (e._wasm_stroke_path = s.zd),
        (e._wasm_clip_path = s.Ad),
        (e._wasm_clip_stroke_path = s.Bd),
        (e._wasm_fill_text = s.Cd),
        (e._wasm_stroke_text = s.Dd),
        (e._wasm_clip_text = s.Ed),
        (e._wasm_clip_stroke_text = s.Fd),
        (e._wasm_ignore_text = s.Gd),
        (e._wasm_fill_shade = s.Hd),
        (e._wasm_fill_image = s.Id),
        (e._wasm_fill_image_mask = s.Jd),
        (e._wasm_clip_image_mask = s.Kd),
        (e._wasm_pop_clip = s.Ld),
        (e._wasm_begin_mask = s.Md),
        (e._wasm_end_mask = s.Nd),
        (e._wasm_begin_group = s.Od),
        (e._wasm_end_group = s.Pd),
        (e._wasm_begin_tile = s.Qd),
        (e._wasm_end_tile = s.Rd),
        (e._wasm_begin_layer = s.Sd),
        (e._wasm_end_layer = s.Td),
        (e._wasm_new_document_writer_with_buffer = s.Ud),
        (e._wasm_begin_page = s.Vd),
        (e._wasm_end_page = s.Wd),
        (e._wasm_close_document_writer = s.Xd),
        (e._wasm_print_stext_page_as_json = s.Yd),
        (e._wasm_search_stext_page = s.Zd),
        (e._wasm_snap_selection = s._d),
        (e._wasm_copy_selection = s.$d),
        (e._wasm_highlight_selection = s.ae),
        (e._wasm_print_stext_page_as_html = s.be),
        (e._wasm_print_stext_page_as_text = s.ce),
        (e._wasm_open_document_with_buffer = s.de),
        (e._wasm_open_document_with_stream = s.ee),
        (e._wasm_format_link_uri = s.fe),
        (e._wasm_needs_password = s.ge),
        (e._wasm_authenticate_password = s.he),
        (e._wasm_has_permission = s.ie),
        (e._wasm_count_pages = s.je),
        (e._wasm_load_page = s.ke),
        (e._wasm_lookup_metadata = s.le),
        (e._wasm_set_metadata = s.me),
        (e._wasm_resolve_link = s.ne),
        (e._wasm_resolve_link_dest = s.oe),
        (e._wasm_load_outline = s.pe),
        (e._wasm_outline_get_page = s.qe),
        (e._wasm_style_document = s.re),
        (e._wasm_layout_document = s.se),
        (e._wasm_is_document_reflowable = s.te),
        (e._wasm_link_set_rect = s.ue),
        (e._wasm_link_set_uri = s.ve),
        (e._wasm_bound_page = s.we),
        (e._wasm_load_links = s.xe),
        (e._wasm_create_link = s.ye),
        (e._wasm_delete_link = s.ze),
        (e._wasm_run_page = s.Ae),
        (e._wasm_run_page_contents = s.Be),
        (e._wasm_run_page_annots = s.Ce),
        (e._wasm_run_page_widgets = s.De),
        (e._wasm_new_stext_page_from_page = s.Ee),
        (e._wasm_new_display_list_from_page = s.Fe),
        (e._wasm_new_display_list_from_page_contents = s.Ge),
        (e._wasm_page_label = s.He),
        (e._wasm_search_page = s.Ie),
        (e._wasm_new_outline_iterator = s.Je),
        (e._wasm_outline_iterator_next = s.Ke),
        (e._wasm_outline_iterator_prev = s.Le),
        (e._wasm_outline_iterator_up = s.Me),
        (e._wasm_outline_iterator_down = s.Ne),
        (e._wasm_outline_iterator_delete = s.Oe),
        (e._wasm_outline_iterator_item = s.Pe),
        (e._wasm_outline_iterator_insert = s.Qe),
        (e._wasm_outline_iterator_update = s.Re),
        (e._wasm_pdf_document_from_fz_document = s.Se),
        (e._wasm_pdf_page_from_fz_page = s.Te),
        (e._wasm_pdf_create_document = s.Ue),
        (e._wasm_pdf_version = s.Ve),
        (e._wasm_pdf_was_repaired = s.We),
        (e._wasm_pdf_has_unsaved_changes = s.Xe),
        (e._wasm_pdf_can_be_saved_incrementally = s.Ye),
        (e._wasm_pdf_count_versions = s.Ze),
        (e._wasm_pdf_count_unsaved_versions = s._e),
        (e._wasm_pdf_validate_change_history = s.$e),
        (e._wasm_pdf_enable_journal = s.af),
        (e._wasm_pdf_undoredo_state_position = s.bf),
        (e._wasm_pdf_undoredo_state_count = s.cf),
        (e._wasm_pdf_undoredo_step = s.df),
        (e._wasm_pdf_begin_operation = s.ef),
        (e._wasm_pdf_begin_implicit_operation = s.ff),
        (e._wasm_pdf_end_operation = s.gf),
        (e._wasm_pdf_abandon_operation = s.hf),
        (e._wasm_pdf_undo = s.jf),
        (e._wasm_pdf_redo = s.kf),
        (e._wasm_pdf_can_undo = s.lf),
        (e._wasm_pdf_can_redo = s.mf),
        (e._wasm_pdf_document_language = s.nf),
        (e._wasm_pdf_set_document_language = s.of),
        (e._wasm_pdf_trailer = s.pf),
        (e._wasm_pdf_xref_len = s.qf),
        (e._wasm_pdf_lookup_page_obj = s.rf),
        (e._wasm_pdf_add_object = s.sf),
        (e._wasm_pdf_create_object = s.tf),
        (e._wasm_pdf_delete_object = s.uf),
        (e._wasm_pdf_add_stream = s.vf),
        (e._wasm_pdf_add_simple_font = s.wf),
        (e._wasm_pdf_add_cjk_font = s.xf),
        (e._wasm_pdf_add_cid_font = s.yf),
        (e._wasm_pdf_add_image = s.zf),
        (e._wasm_pdf_load_image = s.Af),
        (e._wasm_pdf_set_page_tree_cache = s.Bf),
        (e._wasm_pdf_add_page = s.Cf),
        (e._wasm_pdf_insert_page = s.Df),
        (e._wasm_pdf_delete_page = s.Ef),
        (e._wasm_pdf_set_page_labels = s.Ff),
        (e._wasm_pdf_delete_page_labels = s.Gf),
        (e._wasm_pdf_is_embedded_file = s.Hf),
        (e._wasm_pdf_get_filespec_params = s.If),
        (e._wasm_pdf_add_embedded_file = s.Jf),
        (e._wasm_pdf_load_embedded_file_contents = s.Kf),
        (e._wasm_pdf_write_document_buffer = s.Lf),
        (e._wasm_pdf_js_supported = s.Mf),
        (e._wasm_pdf_enable_js = s.Nf),
        (e._wasm_pdf_disable_js = s.Of),
        (e._wasm_pdf_rearrange_pages = s.Pf),
        (e._wasm_pdf_subset_fonts = s.Qf),
        (e._wasm_pdf_bake_document = s.Rf),
        (e._wasm_pdf_count_layer_configs = s.Sf),
        (e._wasm_pdf_layer_config_creator = s.Tf),
        (e._wasm_pdf_layer_config_name = s.Uf),
        (e._wasm_pdf_select_layer_config = s.Vf),
        (e._wasm_pdf_count_layer_config_uis = s.Wf),
        (e._wasm_pdf_layer_config_ui_info = s.Xf),
        (e._wasm_pdf_count_layers = s.Yf),
        (e._wasm_pdf_layer_name = s.Zf),
        (e._wasm_pdf_layer_is_enabled = s._f),
        (e._wasm_pdf_enable_layer = s.$f),
        (e._wasm_pdf_page_transform = s.ag),
        (e._wasm_pdf_set_page_box = s.bg),
        (e._wasm_pdf_first_annot = s.cg),
        (e._wasm_pdf_next_annot = s.dg),
        (e._wasm_pdf_first_widget = s.eg),
        (e._wasm_pdf_next_widget = s.fg),
        (e._wasm_pdf_create_annot = s.gg),
        (e._wasm_pdf_delete_annot = s.hg),
        (e._wasm_pdf_update_page = s.ig),
        (e._wasm_pdf_redact_page = s.jg),
        (e._wasm_pdf_new_graft_map = s.kg),
        (e._wasm_pdf_graft_mapped_object = s.lg),
        (e._wasm_pdf_graft_object = s.mg),
        (e._wasm_pdf_graft_mapped_page = s.ng),
        (e._wasm_pdf_graft_page = s.og),
        (e._wasm_pdf_bound_annot = s.pg),
        (e._wasm_pdf_run_annot = s.qg),
        (e._wasm_pdf_new_pixmap_from_annot = s.rg),
        (e._wasm_pdf_new_display_list_from_annot = s.sg),
        (e._wasm_pdf_update_annot = s.tg),
        (e._wasm_pdf_annot_obj = s.ug),
        (e._wasm_pdf_annot_type = s.vg),
        (e._wasm_pdf_annot_flags = s.wg),
        (e._wasm_pdf_set_annot_flags = s.xg),
        (e._wasm_pdf_annot_contents = s.yg),
        (e._wasm_pdf_set_annot_contents = s.zg),
        (e._wasm_pdf_annot_name = s.Ag),
        (e._wasm_pdf_set_annot_name = s.Bg),
        (e._wasm_pdf_annot_author = s.Cg),
        (e._wasm_pdf_set_annot_author = s.Dg),
        (e._wasm_pdf_annot_subject = s.Eg),
        (e._wasm_pdf_set_annot_subject = s.Fg),
        (e._wasm_pdf_annot_creation_date = s.Gg),
        (e._wasm_pdf_set_annot_creation_date = s.Hg),
        (e._wasm_pdf_annot_modification_date = s.Ig),
        (e._wasm_pdf_set_annot_modification_date = s.Jg),
        (e._wasm_pdf_annot_border_width = s.Kg),
        (e._wasm_pdf_set_annot_border_width = s.Lg),
        (e._wasm_pdf_annot_border_style = s.Mg),
        (e._wasm_pdf_set_annot_border_style = s.Ng),
        (e._wasm_pdf_annot_border_effect = s.Og),
        (e._wasm_pdf_set_annot_border_effect = s.Pg),
        (e._wasm_pdf_annot_border_effect_intensity = s.Qg),
        (e._wasm_pdf_set_annot_border_effect_intensity = s.Rg),
        (e._wasm_pdf_annot_opacity = s.Sg),
        (e._wasm_pdf_set_annot_opacity = s.Tg),
        (e._wasm_pdf_annot_filespec = s.Ug),
        (e._wasm_pdf_set_annot_filespec = s.Vg),
        (e._wasm_pdf_annot_quadding = s.Wg),
        (e._wasm_pdf_set_annot_quadding = s.Xg),
        (e._wasm_pdf_annot_is_open = s.Yg),
        (e._wasm_pdf_set_annot_is_open = s.Zg),
        (e._wasm_pdf_annot_hidden_for_editing = s._g),
        (e._wasm_pdf_set_annot_hidden_for_editing = s.$g),
        (e._wasm_pdf_annot_icon_name = s.ah),
        (e._wasm_pdf_set_annot_icon_name = s.bh),
        (e._wasm_pdf_annot_intent = s.ch),
        (e._wasm_pdf_set_annot_intent = s.dh),
        (e._wasm_pdf_annot_callout_style = s.eh),
        (e._wasm_pdf_set_annot_callout_style = s.fh),
        (e._wasm_pdf_annot_line_leader = s.gh),
        (e._wasm_pdf_set_annot_line_leader = s.hh),
        (e._wasm_pdf_annot_line_leader_extension = s.ih),
        (e._wasm_pdf_set_annot_line_leader_extension = s.jh),
        (e._wasm_pdf_annot_line_leader_offset = s.kh),
        (e._wasm_pdf_set_annot_line_leader_offset = s.lh),
        (e._wasm_pdf_annot_line_caption = s.mh),
        (e._wasm_pdf_set_annot_line_caption = s.nh),
        (e._wasm_pdf_annot_rich_defaults = s.oh),
        (e._wasm_pdf_set_annot_rich_defaults = s.ph),
        (e._wasm_pdf_annot_callout_point = s.qh),
        (e._wasm_pdf_annot_line_caption_offset = s.rh),
        (e._wasm_pdf_annot_rect = s.sh),
        (e._wasm_pdf_annot_popup = s.th),
        (e._wasm_pdf_annot_quad_point_count = s.uh),
        (e._wasm_pdf_annot_quad_point = s.vh),
        (e._wasm_pdf_annot_vertex_count = s.wh),
        (e._wasm_pdf_annot_vertex = s.xh),
        (e._wasm_pdf_annot_ink_list_count = s.yh),
        (e._wasm_pdf_annot_ink_list_stroke_count = s.zh),
        (e._wasm_pdf_annot_ink_list_stroke_vertex = s.Ah),
        (e._wasm_pdf_annot_rich_contents = s.Bh),
        (e._wasm_pdf_annot_border_dash_count = s.Ch),
        (e._wasm_pdf_annot_border_dash_item = s.Dh),
        (e._wasm_pdf_annot_has_rect = s.Eh),
        (e._wasm_pdf_annot_has_ink_list = s.Fh),
        (e._wasm_pdf_annot_has_quad_points = s.Gh),
        (e._wasm_pdf_annot_has_vertices = s.Hh),
        (e._wasm_pdf_annot_has_line = s.Ih),
        (e._wasm_pdf_annot_has_interior_color = s.Jh),
        (e._wasm_pdf_annot_has_line_ending_styles = s.Kh),
        (e._wasm_pdf_annot_has_border = s.Lh),
        (e._wasm_pdf_annot_has_border_effect = s.Mh),
        (e._wasm_pdf_annot_has_icon_name = s.Nh),
        (e._wasm_pdf_annot_has_open = s.Oh),
        (e._wasm_pdf_annot_has_author = s.Ph),
        (e._wasm_pdf_annot_has_subject = s.Qh),
        (e._wasm_pdf_annot_has_filespec = s.Rh),
        (e._wasm_pdf_annot_has_callout = s.Sh),
        (e._wasm_pdf_annot_has_rich_contents = s.Th),
        (e._wasm_pdf_annot_language = s.Uh),
        (e._wasm_pdf_set_annot_language = s.Vh),
        (e._wasm_pdf_set_annot_popup = s.Wh),
        (e._wasm_pdf_set_annot_rect = s.Xh),
        (e._wasm_pdf_clear_annot_quad_points = s.Yh),
        (e._wasm_pdf_clear_annot_vertices = s.Zh),
        (e._wasm_pdf_clear_annot_ink_list = s._h),
        (e._wasm_pdf_clear_annot_border_dash = s.$h),
        (e._wasm_pdf_add_annot_quad_point = s.ai),
        (e._wasm_pdf_add_annot_vertex = s.bi),
        (e._wasm_pdf_add_annot_ink_list_stroke = s.ci),
        (e._wasm_pdf_add_annot_ink_list_stroke_vertex = s.di),
        (e._wasm_pdf_add_annot_border_dash_item = s.ei),
        (e._wasm_pdf_annot_line_ending_styles_start = s.fi),
        (e._wasm_pdf_annot_line_1 = s.gi),
        (e._wasm_pdf_annot_line_2 = s.hi),
        (e._wasm_pdf_set_annot_line = s.ii),
        (e._wasm_pdf_set_annot_callout_point = s.ji),
        (e._wasm_pdf_annot_callout_line = s.ki),
        (e._wasm_pdf_set_annot_callout_line = s.li),
        (e._wasm_pdf_set_annot_line_caption_offset = s.mi),
        (e._wasm_pdf_annot_line_ending_styles_end = s.ni),
        (e._wasm_pdf_set_annot_line_ending_styles = s.oi),
        (e._wasm_pdf_annot_color = s.pi),
        (e._wasm_pdf_annot_interior_color = s.qi),
        (e._wasm_pdf_set_annot_color = s.ri),
        (e._wasm_pdf_set_annot_interior_color = s.si),
        (e._wasm_pdf_set_annot_default_appearance = s.ti),
        (e._wasm_pdf_annot_default_appearance_font = s.ui),
        (e._wasm_pdf_annot_default_appearance_size = s.vi),
        (e._wasm_pdf_annot_default_appearance_color = s.wi),
        (e._wasm_pdf_set_annot_rich_contents = s.xi),
        (e._wasm_pdf_set_annot_stamp_image = s.yi),
        (e._wasm_pdf_set_annot_appearance_from_display_list = s.zi),
        (e._wasm_pdf_set_annot_appearance = s.Ai),
        (e._wasm_pdf_apply_redaction = s.Bi),
        (e._wasm_pdf_reset_form = s.Ci),
        (e._wasm_pdf_annot_field_type = s.Di),
        (e._wasm_pdf_annot_field_flags = s.Ei),
        (e._wasm_pdf_annot_field_label = s.Fi),
        (e._wasm_pdf_annot_field_value = s.Gi),
        (e._wasm_pdf_load_field_name = s.Hi),
        (e._wasm_pdf_annot_text_widget_max_len = s.Ii),
        (e._wasm_pdf_set_annot_text_field_value = s.Ji),
        (e._wasm_pdf_set_annot_choice_field_value = s.Ki),
        (e._wasm_pdf_annot_choice_field_option_count = s.Li),
        (e._wasm_pdf_annot_choice_field_option = s.Mi),
        (e._wasm_pdf_toggle_widget = s.Ni),
        (e._wasm_pdf_is_indirect = s.Oi),
        (e._wasm_pdf_is_bool = s.Pi),
        (e._wasm_pdf_is_int = s.Qi),
        (e._wasm_pdf_is_real = s.Ri),
        (e._wasm_pdf_is_number = s.Si),
        (e._wasm_pdf_is_name = s.Ti),
        (e._wasm_pdf_is_string = s.Ui),
        (e._wasm_pdf_is_array = s.Vi),
        (e._wasm_pdf_is_dict = s.Wi),
        (e._wasm_pdf_is_stream = s.Xi),
        (e._wasm_pdf_to_num = s.Yi),
        (e._wasm_pdf_to_bool = s.Zi),
        (e._wasm_pdf_to_real = s._i),
        (e._wasm_pdf_to_name = s.$i),
        (e._wasm_pdf_to_text_string = s.aj),
        (e._wasm_pdf_new_indirect = s.bj),
        (e._wasm_pdf_new_array = s.cj),
        (e._wasm_pdf_new_dict = s.dj),
        (e._wasm_pdf_new_bool = s.ej),
        (e._wasm_pdf_new_int = s.fj),
        (e._wasm_pdf_new_real = s.gj),
        (e._wasm_pdf_new_name = s.hj),
        (e._wasm_pdf_new_text_string = s.ij),
        (e._wasm_pdf_new_string = s.jj),
        (e._wasm_pdf_resolve_indirect = s.kj),
        (e._wasm_pdf_array_len = s.lj),
        (e._wasm_pdf_array_get = s.mj),
        (e._wasm_pdf_dict_get = s.nj),
        (e._wasm_pdf_dict_len = s.oj),
        (e._wasm_pdf_dict_get_key = s.pj),
        (e._wasm_pdf_dict_get_val = s.qj),
        (e._wasm_pdf_dict_get_inheritable = s.rj),
        (e._wasm_pdf_dict_gets = s.sj),
        (e._wasm_pdf_dict_gets_inheritable = s.tj),
        (e._wasm_pdf_dict_put = s.uj),
        (e._wasm_pdf_dict_puts = s.vj),
        (e._wasm_pdf_dict_del = s.wj),
        (e._wasm_pdf_dict_dels = s.xj),
        (e._wasm_pdf_array_put = s.yj),
        (e._wasm_pdf_array_push = s.zj),
        (e._wasm_pdf_array_delete = s.Aj),
        (e._wasm_pdf_sprint_obj = s.Bj),
        (e._wasm_pdf_load_stream = s.Cj),
        (e._wasm_pdf_load_raw_stream = s.Dj),
        (e._wasm_pdf_update_object = s.Ej),
        (e._wasm_pdf_update_stream = s.Fj),
        (e._wasm_pdf_to_string = s.Gj),
        (e._wasm_new_stream = s.Hj),
        (e._wasm_walk_path = s.Ij),
        (e._wasm_walk_text = s.Jj),
        (e._wasm_enable_log_callback = s.Kj),
        (e._wasm_new_js_device = s.Lj),
        s.Mj);
    return (
      (function () {
        if (e.preInit)
          for (
            typeof e.preInit == "function" && (e.preInit = [e.preInit]);
            e.preInit.length > 0;
          )
            e.preInit.shift()();
      })(),
      (function y() {
        function x() {
          ((e.calledRun = !0),
            le ||
              ((Ue = !0),
              s.x(),
              n(e),
              e.onRuntimeInitialized?.(),
              (function () {
                if (e.postRun)
                  for (
                    typeof e.postRun == "function" && (e.postRun = [e.postRun]);
                    e.postRun.length;
                  )
                    qo(e.postRun.shift());
                vr(Er);
              })()));
        }
        be > 0
          ? (un = y)
          : ((function () {
              if (e.preRun)
                for (
                  typeof e.preRun == "function" && (e.preRun = [e.preRun]);
                  e.preRun.length;
                )
                  _o(e.preRun.shift());
              vr(ln);
            })(),
            be > 0
              ? (un = y)
              : e.setStatus
                ? (e.setStatus("Running..."),
                  setTimeout(() => {
                    (setTimeout(() => e.setStatus(""), 1), x());
                  }, 1))
                : x());
      })(),
      f
    );
  },
  Ic = cu;
var Et = null;
typeof process < "u" &&
  process.versions &&
  process.versions.node &&
  (Et = await import("node:fs"));
var _ = await Ic(globalThis.$libmupdf_wasm_Module);
_._wasm_init_context();
function wt(o) {
  return _._wasm_malloc(o);
}
function Jn(o) {
  _._wasm_free(o);
}
var Pc = {
    listBlocks() {
      _._wasm_Memento_listBlocks();
    },
    checkAllMemory() {
      _._wasm_Memento_checkAllMemory();
    },
  },
  dt = {
    identity: [1, 0, 0, 1, 0, 0],
    scale(o, n) {
      return [o, 0, 0, n, 0, 0];
    },
    translate(o, n) {
      return [1, 0, 0, 1, o, n];
    },
    rotate(o) {
      for (; o < 0;) o += 360;
      for (; o >= 360;) o -= 360;
      let n = Math.sin((o * Math.PI) / 180),
        r = Math.cos((o * Math.PI) / 180);
      return [r, n, -n, r, 0, 0];
    },
    invert(o) {
      oe(o);
      let n = o[0] * o[3] - o[1] * o[2];
      if (n > -1e-23 && n < 1e-23) return o;
      let r = 1 / n,
        e = o[3] * r,
        f = -o[1] * r,
        p = -o[2] * r,
        d = o[0] * r,
        l = -o[4] * e - o[5] * p,
        g = -o[4] * f - o[5] * d;
      return [e, f, p, d, l, g];
    },
    concat(o, n) {
      return (
        oe(o),
        oe(n),
        [
          o[0] * n[0] + o[1] * n[2],
          o[0] * n[1] + o[1] * n[3],
          o[2] * n[0] + o[3] * n[2],
          o[2] * n[1] + o[3] * n[3],
          o[4] * n[0] + o[5] * n[2] + n[4],
          o[4] * n[1] + o[5] * n[3] + n[5],
        ]
      );
    },
  },
  Nn = {
    MIN_INF_RECT: 2147483648,
    MAX_INF_RECT: 2147483520,
    empty: [2147483648, 2147483648, 2147483520, 2147483520],
    invalid: [0, 0, -1, -1],
    infinite: [2147483520, 2147483520, 2147483648, 2147483648],
    isEmpty: function (o) {
      return (Ye(o), o[0] >= o[2] || o[1] >= o[3]);
    },
    isValid: function (o) {
      return (Ye(o), o[0] <= o[2] && o[1] <= o[3]);
    },
    isInfinite: function (o) {
      return (
        Ye(o),
        o[0] === Nn.MAX_INF_RECT &&
          o[1] === Nn.MAX_INF_RECT &&
          o[2] === Nn.MIN_INF_RECT &&
          o[3] === Nn.MIN_INF_RECT
      );
    },
    transform: function (o, n) {
      (Ye(o), oe(n));
      var r;
      if (Nn.isInfinite(o) || !Nn.isValid(o)) return o;
      var e = o[0] * n[0],
        f = o[2] * n[0];
      e > f && ((r = e), (e = f), (f = r));
      var p = o[1] * n[2],
        d = o[3] * n[2];
      (p > d && ((r = p), (p = d), (d = r)), (e += p + n[4]), (f += d + n[4]));
      var l = o[0] * n[1],
        g = o[2] * n[1];
      l > g && ((r = l), (l = g), (g = r));
      var w = o[1] * n[3],
        D = o[3] * n[3];
      return (
        w > D && ((r = w), (w = D), (D = r)),
        (l += w + n[5]),
        (g += D + n[5]),
        [e, l, f, g]
      );
    },
  };
function Sc() {
  _._wasm_enable_icc();
}
function Oc() {
  _._wasm_disable_icc();
}
function kc(o) {
  _._wasm_set_user_css(K(o));
}
function du() {
  _._wasm_empty_store();
}
function uu(o) {
  return _._wasm_shrink_store(o);
}
function Rc(o) {
  pi = o;
}
var vo = null;
globalThis.$libmupdf_log_error = function (o) {
  vo?.error?.(_e(o));
};
globalThis.$libmupdf_log_warning = function (o) {
  vo?.warning?.(_e(o));
};
function Ac(o) {
  (typeof o == "function" ? (vo = { error: o, warning: o }) : (vo = o),
    _._wasm_enable_log_callback(o !== null));
}
var vc = wt(4),
  ut = wt(24) >> 2,
  fn = wt(32) >> 2,
  zn = wt(24) >> 2,
  nt = wt(16) >> 2,
  xn = wt(32) >> 2,
  xo = [0, 0];
function P(o, n) {
  if (typeof n == "string" && typeof o !== n)
    throw new TypeError("expected " + n);
  if (typeof n == "function" && !(o instanceof n))
    throw new TypeError("expected " + n.name);
}
function To(o) {
  if (!Array.isArray(o) || o.length !== 2)
    throw new TypeError("expected point");
}
function Ye(o) {
  if (!Array.isArray(o) || o.length !== 4)
    throw new TypeError("expected rectangle");
}
function oe(o) {
  if (!Array.isArray(o) || o.length !== 6)
    throw new TypeError("expected matrix");
}
function Lc(o) {
  if (!Array.isArray(o) || o.length !== 8) throw new TypeError("expected quad");
}
function dr(o) {
  if (!Array.isArray(o) || (o.length !== 1 && o.length !== 3 && o.length !== 4))
    throw new TypeError("expected color array");
}
function si(o) {
  if (
    !Array.isArray(o) ||
    (o.length !== 0 && o.length !== 1 && o.length !== 3 && o.length !== 4)
  )
    throw new TypeError("expected color array");
}
function Wt(o) {
  if (o instanceof yt) return o.pointer;
  if (o instanceof ArrayBuffer || o instanceof Uint8Array)
    return new yt(o).pointer;
  if (typeof o == "string") return new yt(o).pointer;
  throw new TypeError("expected buffer");
}
function ct(o, n) {
  if (typeof o == "number" && o >= 0 && o < n.length) return o;
  if (typeof o == "string") {
    let r = n.indexOf(o);
    if (r >= 0) return r;
  }
  throw new TypeError(`invalid enum value ("${o}"; expected ${n.join(", ")})`);
}
function lu(o) {
  var n = _.lengthBytesUTF8(o) + 1,
    r = wt(n);
  return (_.stringToUTF8(o, r, n), r);
}
function Oo(o, n) {
  return (xo[n] && (Jn(xo[n]), (xo[n] = 0)), (xo[n] = lu(o)));
}
function K(o) {
  return Oo(o, 0);
}
function Vr(o) {
  return Oo(o, 1);
}
function Wr(o) {
  return typeof o == "string" ? Oo(o, 0) : 0;
}
function Eo(o) {
  return typeof o == "string" ? Oo(o, 1) : 0;
}
function Tn(o) {
  return ((_.HEAPF32[ut + 0] = o[0]), (_.HEAPF32[ut + 1] = o[1]), ut << 2);
}
function Gr(o) {
  return (
    (_.HEAPF32[ut + 2] = o[0]),
    (_.HEAPF32[ut + 3] = o[1]),
    (ut + 2) << 2
  );
}
function hu(o) {
  return (
    (_.HEAPF32[ut + 4] = o[0]),
    (_.HEAPF32[ut + 5] = o[1]),
    (ut + 4) << 2
  );
}
function bt(o) {
  return (
    (_.HEAPF32[fn + 0] = o[0]),
    (_.HEAPF32[fn + 1] = o[1]),
    (_.HEAPF32[fn + 2] = o[2]),
    (_.HEAPF32[fn + 3] = o[3]),
    fn << 2
  );
}
function mu(o) {
  return (
    (_.HEAPF32[fn + 4] = o[0]),
    (_.HEAPF32[fn + 5] = o[1]),
    (_.HEAPF32[fn + 6] = o[2]),
    (_.HEAPF32[fn + 7] = o[3]),
    (fn + 4) << 2
  );
}
function fe(o) {
  return (
    (_.HEAPF32[zn + 0] = o[0]),
    (_.HEAPF32[zn + 1] = o[1]),
    (_.HEAPF32[zn + 2] = o[2]),
    (_.HEAPF32[zn + 3] = o[3]),
    (_.HEAPF32[zn + 4] = o[4]),
    (_.HEAPF32[zn + 5] = o[5]),
    zn << 2
  );
}
function Mc(o) {
  return (
    (_.HEAPF32[xn + 0] = o[0]),
    (_.HEAPF32[xn + 1] = o[1]),
    (_.HEAPF32[xn + 2] = o[2]),
    (_.HEAPF32[xn + 3] = o[3]),
    (_.HEAPF32[xn + 4] = o[4]),
    (_.HEAPF32[xn + 5] = o[5]),
    (_.HEAPF32[xn + 6] = o[6]),
    (_.HEAPF32[xn + 7] = o[7]),
    xn << 2
  );
}
function Ut(o) {
  if (typeof o < "u")
    switch (o.length) {
      case 0:
        break;
      case 1:
        _.HEAPF32[nt + 0] = o[0];
        break;
      case 3:
        ((_.HEAPF32[nt + 0] = o[0]),
          (_.HEAPF32[nt + 1] = o[1]),
          (_.HEAPF32[nt + 2] = o[2]));
        break;
      case 4:
        ((_.HEAPF32[nt + 0] = o[0]),
          (_.HEAPF32[nt + 1] = o[1]),
          (_.HEAPF32[nt + 2] = o[2]),
          (_.HEAPF32[nt + 3] = o[3]));
        break;
    }
  return nt << 2;
}
function Jr(o) {
  return o == null ? "" : typeof o == "string" ? o : JSON.stringify(o);
}
function gu(o) {
  if (o === 1) return [_.HEAPF32[nt]];
  if (o === 3) return [_.HEAPF32[nt + 0], _.HEAPF32[nt + 1], _.HEAPF32[nt + 2]];
  if (o === 4)
    return [
      _.HEAPF32[nt + 0],
      _.HEAPF32[nt + 1],
      _.HEAPF32[nt + 2],
      _.HEAPF32[nt + 3],
    ];
  throw new TypeError("invalid number of components for Color: " + o);
}
function fi(o) {
  return o === 0 ? [] : gu(o);
}
function ur(o, n) {
  let r = n >> 2,
    e = [];
  for (let f = 0; f < o; ++f) e.push(_.HEAPF32[r + f]);
  return e;
}
function jc(o) {
  return o === 0 ? null : _.UTF8ToString(o);
}
function _e(o) {
  return _.UTF8ToString(o);
}
function Vn(o) {
  let n = _.UTF8ToString(o);
  return (Jn(o), n);
}
function Ht(o) {
  let n = o >> 2;
  return [_.HEAPF32[n + 0], _.HEAPF32[n + 1]];
}
function ht(o) {
  let n = o >> 2;
  return [
    _.HEAPF32[n + 0],
    _.HEAPF32[n + 1],
    _.HEAPF32[n + 2],
    _.HEAPF32[n + 3],
  ];
}
function Xe(o) {
  let n = o >> 2;
  return [
    _.HEAPF32[n + 0],
    _.HEAPF32[n + 1],
    _.HEAPF32[n + 2],
    _.HEAPF32[n + 3],
    _.HEAPF32[n + 4],
    _.HEAPF32[n + 5],
  ];
}
function Hr(o) {
  let n = o >> 2;
  return [
    _.HEAPF32[n + 0],
    _.HEAPF32[n + 1],
    _.HEAPF32[n + 2],
    _.HEAPF32[n + 3],
    _.HEAPF32[n + 4],
    _.HEAPF32[n + 5],
    _.HEAPF32[n + 6],
    _.HEAPF32[n + 7],
  ];
}
function Io(o) {
  let n = _._wasm_buffer_get_data(o),
    r = _._wasm_buffer_get_len(o);
  return _.HEAPU8.slice(n, n + r);
}
function bu(o) {
  return {
    text: _._wasm_pdf_layer_config_ui_get_text(o),
    depth: _._wasm_pdf_layer_config_ui_get_depth(o),
    type: _._wasm_pdf_layer_config_ui_get_type(o),
    selected: _._wasm_pdf_layer_config_ui_get_selected(o),
    locked: _._wasm_pdf_layer_config_ui_get_locked(o),
  };
}
function Ec(o) {
  var n = (o >> 16) & 255,
    r = (o >> 8) & 255,
    e = o & 255;
  return [n / 255, r / 255, e / 255];
}
function ci(o, n, r, e) {
  (P(r, "string"), (e = Jr(e)));
  let p = 0,
    d = 0;
  try {
    ((p = wt(32 * 500)), (d = wt(4 * 500)));
    let l = o(n, K(r), d, p, 500, Vr(e)),
      g = [];
    if (l > 0) {
      let w = [];
      for (let D = 0; D < l; ++D) {
        let I = _.HEAP32[(d >> 2) + D],
          E = Hr(p + D * 32);
        (D > 0 && I && (g.push(w), (w = [])), w.push(E));
      }
      g.push(w);
    }
    return g;
  } finally {
    (Jn(d), Jn(p));
  }
}
var Fe = class {
    constructor(n) {
      if (typeof n != "number") throw new Error("invalid pointer: " + typeof n);
      if (n !== 0) {
        let r = this.constructor;
        (r._finalizer || (r._finalizer = new FinalizationRegistry(r._drop)),
          r._finalizer.register(this, n, this));
      }
      this.pointer = n;
    }
    destroy() {
      if (this.pointer !== 0) {
        let n = this.constructor;
        (n._finalizer.unregister(this), n._drop(this.pointer));
      }
      this.pointer = 0;
    }
    [Symbol.for("nodejs.util.inspect.custom")]() {
      return this.toString();
    }
    toString() {
      return `[${this.constructor.name} ${this.pointer}]`;
    }
    valueOf() {
      throw new Error("cannot convert Userdata to Javascript value");
    }
  },
  yt = class o extends Fe {
    constructor(n) {
      if (typeof n > "u") super(_._wasm_new_buffer(1024));
      else if (typeof n == "number") super(n);
      else if (typeof n == "string") {
        let r = _.lengthBytesUTF8(n),
          e = wt(r + 1);
        (_.stringToUTF8(n, e, r + 1),
          super(_._wasm_new_buffer_from_data(e, r)));
      } else if (n instanceof ArrayBuffer || n instanceof Uint8Array) {
        let r = n.byteLength,
          e = wt(r);
        (_.HEAPU8.set(new Uint8Array(n), e),
          super(_._wasm_new_buffer_from_data(e, r)));
      }
    }
    get length() {
      return this.getLength();
    }
    set length(n) {
      throw new TypeError("buffer length is read-only");
    }
    getLength() {
      return _._wasm_buffer_get_len(this.pointer);
    }
    readByte(n) {
      let r = _._wasm_buffer_get_data(this.pointer);
      return _.HEAPU8[r + n];
    }
    write(n) {
      _._wasm_append_string(this.pointer, K(n));
    }
    writeByte(n) {
      _._wasm_append_byte(this.pointer, n);
    }
    writeLine(n) {
      (this.write(n), this.writeByte(10));
    }
    writeBuffer(n) {
      _._wasm_append_buffer(this.pointer, Wt(n));
    }
    asUint8Array() {
      let n = _._wasm_buffer_get_data(this.pointer),
        r = _._wasm_buffer_get_len(this.pointer);
      return _.HEAPU8.subarray(n, n + r);
    }
    slice(n, r) {
      return (
        typeof r > "u" && (r = this.getLength()),
        new o(_._wasm_slice_buffer(this.pointer, n, r))
      );
    }
    asString() {
      return _e(_._wasm_string_from_buffer(this.pointer));
    }
    save(n) {
      if (Et) Et.writeFileSync(n, this.asUint8Array());
      else throw new Error("missing 'fs' module");
    }
  };
yt._drop = _._wasm_drop_buffer;
var Q = class o extends Fe {
  constructor(n, r) {
    if (typeof n == "number") super(n);
    else {
      if (typeof n == "string")
        if (Et) n = Et.readFileSync(n);
        else throw new Error("missing 'fs' module");
      super(_._wasm_new_icc_colorspace(Wr(r), Wt(n)));
    }
  }
  getName() {
    return _e(_._wasm_colorspace_get_name(this.pointer));
  }
  getType() {
    return (
      o.COLORSPACE_TYPES[_._wasm_colorspace_get_type(this.pointer)] || "None"
    );
  }
  getNumberOfComponents() {
    return _._wasm_colorspace_get_n(this.pointer);
  }
  isGray() {
    return this.getType() === "Gray";
  }
  isRGB() {
    return this.getType() === "RGB";
  }
  isCMYK() {
    return this.getType() === "CMYK";
  }
  isIndexed() {
    return this.getType() === "Indexed";
  }
  isLab() {
    return this.getType() === "Lab";
  }
  isDeviceN() {
    return this.getType() === "Separation";
  }
  isSubtractive() {
    return this.getType() === "CMYK" || this.getType() === "Separation";
  }
  toString() {
    return "[ColorSpace " + this.getName() + "]";
  }
};
Q._drop = _._wasm_drop_colorspace;
Q.COLORSPACE_TYPES = [
  "None",
  "Gray",
  "RGB",
  "BGR",
  "CMYK",
  "Lab",
  "Indexed",
  "Separation",
];
Q.DeviceGray = new Q(_._wasm_device_gray());
Q.DeviceRGB = new Q(_._wasm_device_rgb());
Q.DeviceBGR = new Q(_._wasm_device_bgr());
Q.DeviceCMYK = new Q(_._wasm_device_cmyk());
Q.Lab = new Q(_._wasm_device_lab());
var ve = class o extends Fe {
  constructor(n, r, e = 0) {
    let f = 0;
    if (typeof n == "number") f = _._wasm_keep_font(n);
    else {
      if (typeof r == "string")
        if (Et) r = Et.readFileSync(r);
        else throw new Error("missing 'fs' module");
      r
        ? (f = _._wasm_new_font_from_buffer(K(n), Wt(r), e))
        : n === "zh-Hant"
          ? (f = _._wasm_new_cjk_font(o.ADOBE_CNS))
          : n === "zh-Hans"
            ? (f = _._wasm_new_cjk_font(o.ADOBE_GB))
            : n === "ja"
              ? (f = _._wasm_new_cjk_font(o.ADOBE_JAPAN))
              : n === "ko"
                ? (f = _._wasm_new_cjk_font(o.ADOBE_KOREA))
                : (f = _._wasm_new_base14_font(K(n)));
    }
    super(f);
  }
  getName() {
    return _e(_._wasm_font_get_name(this.pointer));
  }
  encodeCharacter(n) {
    return (
      typeof n == "string" && (n = n.charCodeAt(0)),
      _._wasm_encode_character(this.pointer, n)
    );
  }
  advanceGlyph(n, r = 0) {
    return _._wasm_advance_glyph(this.pointer, n, r);
  }
  isMono() {
    return !!_._wasm_font_is_monospaced(this.pointer);
  }
  isSerif() {
    return !!_._wasm_font_is_serif(this.pointer);
  }
  isBold() {
    return !!_._wasm_font_is_bold(this.pointer);
  }
  isItalic() {
    return !!_._wasm_font_is_italic(this.pointer);
  }
};
ve._drop = _._wasm_drop_font;
ve.SIMPLE_ENCODING = ["Latin", "Greek", "Cyrillic"];
ve.SIMPLE_ENCODING_LATIN = "Latin";
ve.SIMPLE_ENCODING_GREEK = "Greek";
ve.SIMPLE_ENCODING_CYRILLIC = "Cyrillic";
ve.ADOBE_CNS = 0;
ve.ADOBE_GB = 1;
ve.ADOBE_JAPAN = 2;
ve.ADOBE_KOREA = 3;
ve.CJK_ORDERING_BY_LANG = {
  "Adobe-CNS1": 0,
  "Adobe-GB1": 1,
  "Adobe-Japan1": 2,
  "Adobe-Korea1": 3,
  "zh-Hant": 0,
  "zh-TW": 0,
  "zh-HK": 0,
  "zh-Hans": 1,
  "zh-CN": 1,
  ja: 2,
  ko: 3,
};
var it = class o extends Fe {
  constructor(n, r) {
    let e = 0;
    if (typeof n == "number") e = _._wasm_keep_image(n);
    else if (n instanceof $t)
      e = _._wasm_new_image_from_pixmap(n.pointer, r ? r.pointer : 0);
    else {
      if (typeof n == "string")
        if (Et) n = Et.readFileSync(n);
        else throw new Error("missing 'fs' module");
      e = _._wasm_new_image_from_buffer(Wt(n));
    }
    super(e);
  }
  getWidth() {
    return _._wasm_image_get_w(this.pointer);
  }
  getHeight() {
    return _._wasm_image_get_h(this.pointer);
  }
  getNumberOfComponents() {
    return _._wasm_image_get_n(this.pointer);
  }
  getBitsPerComponent() {
    return _._wasm_image_get_bpc(this.pointer);
  }
  getXResolution() {
    return _._wasm_image_get_xres(this.pointer);
  }
  getYResolution() {
    return _._wasm_image_get_yres(this.pointer);
  }
  getImageMask() {
    return !!_._wasm_image_get_imagemask(this.pointer);
  }
  getColorSpace() {
    let n = _._wasm_image_get_colorspace(this.pointer);
    return n ? new Q(_._wasm_keep_colorspace(n)) : null;
  }
  getMask() {
    let n = _._wasm_image_get_mask(this.pointer);
    return n ? new o(_._wasm_keep_image(n)) : null;
  }
  toPixmap() {
    return new $t(_._wasm_get_pixmap_from_image(this.pointer));
  }
};
it._drop = _._wasm_drop_image;
var rt = class o extends Fe {
  constructor(n) {
    if (typeof n == "number") return (super(n), this);
    super(_._wasm_new_stroke_state(n?.dashes?.length ?? 0));
    let r = ct(n.lineCap, o.LINE_CAP),
      e = ct(n.lineJoin, o.LINE_JOIN);
    if (
      (_._wasm_stroke_state_set_start_cap(this.pointer, r),
      _._wasm_stroke_state_set_dash_cap(this.pointer, r),
      _._wasm_stroke_state_set_end_cap(this.pointer, r),
      _._wasm_stroke_state_set_linejoin(this.pointer, e),
      _._wasm_stroke_state_set_linewidth(this.pointer, n.lineWidth),
      _._wasm_stroke_state_set_miterlimit(this.pointer, n.miterLimit),
      _._wasm_stroke_state_set_dash_phase(this.pointer, n.dashPhase ?? 0),
      n.dashes)
    )
      for (let f = 0; f < n.dashes.length; ++f)
        _._wasm_stroke_state_set_dash_item(this.pointer, f, n.dashes[f] ?? 0);
  }
  getLineCap() {
    return _._wasm_stroke_state_get_start_cap(this.pointer);
  }
  getLineJoin() {
    return _._wasm_stroke_state_get_linejoin(this.pointer);
  }
  getLineWidth() {
    return _._wasm_stroke_state_get_linewidth(this.pointer);
  }
  getMiterLimit() {
    return _._wasm_stroke_state_get_miterlimit(this.pointer);
  }
  getDashPhase() {
    return _._wasm_stroke_state_get_dash_phase(this.pointer);
  }
  getDashes() {
    var n = _._wasm_stroke_state_get_dash_len(this.pointer);
    if (n > 0) {
      var r = [];
      for (let e = 0; e < n; ++e)
        r[e] = _._wasm_stroke_state_get_dash_item(this.pointer, e);
      return r;
    }
    return null;
  }
};
rt._drop = _._wasm_drop_stroke_state;
rt.LINE_CAP = ["Butt", "Round", "Square", "Triangle"];
rt.LINE_JOIN = ["Miter", "Round", "Bevel", "MiterXPS"];
var vt = class extends Fe {
  constructor(n) {
    typeof n == "number" ? super(n) : super(_._wasm_new_path());
  }
  getBounds(n, r) {
    return (
      n !== null && P(n, rt),
      oe(r),
      ht(_._wasm_bound_path(this.pointer, n?.pointer, fe(r)))
    );
  }
  moveTo(n, r) {
    (P(n, "number"), P(r, "number"), _._wasm_moveto(this.pointer, n, r));
  }
  lineTo(n, r) {
    (P(n, "number"), P(r, "number"), _._wasm_lineto(this.pointer, n, r));
  }
  curveTo(n, r, e, f, p, d) {
    (P(n, "number"),
      P(r, "number"),
      P(e, "number"),
      P(f, "number"),
      P(p, "number"),
      P(d, "number"),
      _._wasm_curveto(this.pointer, n, r, e, f, p, d));
  }
  curveToV(n, r, e, f) {
    (P(n, "number"),
      P(r, "number"),
      P(e, "number"),
      P(f, "number"),
      _._wasm_curvetov(this.pointer, n, r, e, f));
  }
  curveToY(n, r, e, f) {
    (P(n, "number"),
      P(r, "number"),
      P(e, "number"),
      P(f, "number"),
      _._wasm_curvetoy(this.pointer, n, r, e, f));
  }
  closePath() {
    _._wasm_closepath(this.pointer);
  }
  rect(n, r, e, f) {
    (P(n, "number"),
      P(r, "number"),
      P(e, "number"),
      P(f, "number"),
      _._wasm_rectto(this.pointer, n, r, e, f));
  }
  transform(n) {
    (oe(n), _._wasm_transform_path(this.pointer, fe(n)));
  }
  walk(n) {
    let r = Du++;
    (hr.set(r, n), _._wasm_walk_path(this.pointer, r), hr.delete(r));
  }
};
vt._drop = _._wasm_drop_path;
var lt = class extends Fe {
  constructor(n) {
    typeof n == "number" ? super(n) : super(_._wasm_new_text());
  }
  getBounds(n, r) {
    return (
      n !== null && P(n, rt),
      oe(r),
      ht(_._wasm_bound_text(this.pointer, n?.pointer, fe(r)))
    );
  }
  showGlyph(n, r, e, f, p = 0) {
    (P(n, ve),
      oe(r),
      P(e, "number"),
      P(f, "number"),
      _._wasm_show_glyph(this.pointer, n.pointer, fe(r), e, f, p));
  }
  showString(n, r, e, f = 0) {
    return (
      P(n, ve),
      oe(r),
      P(e, "string"),
      Xe(_._wasm_show_string(this.pointer, n.pointer, fe(r), K(e), f))
    );
  }
  walk(n) {
    let r = xu++;
    (Ur.set(r, n), _._wasm_walk_text(this.pointer, r), Ur.delete(r));
  }
};
lt._drop = _._wasm_drop_text;
var In = class extends Fe {
  constructor(n) {
    let r = 0;
    (typeof n == "number"
      ? (r = n)
      : (Ye(n), (r = _._wasm_new_display_list(bt(n)))),
      super(r));
  }
  getBounds() {
    return ht(_._wasm_bound_display_list(this.pointer));
  }
  toPixmap(n, r, e = !1) {
    return (
      oe(n),
      P(r, Q),
      new $t(
        _._wasm_new_pixmap_from_display_list(this.pointer, fe(n), r.pointer, e),
      )
    );
  }
  toStructuredText(n) {
    return (
      (n = Jr(n)),
      new tn(_._wasm_new_stext_page_from_display_list(this.pointer, K(n)))
    );
  }
  run(n, r) {
    (P(n, ie), oe(r), _._wasm_run_display_list(this.pointer, n.pointer, fe(r)));
  }
  search(n, r) {
    return ci(_._wasm_search_display_list, this.pointer, n, r);
  }
};
In._drop = _._wasm_drop_display_list;
var $t = class o extends Fe {
  constructor(n, r, e = !1) {
    (typeof n == "number" && super(n),
      n instanceof Q &&
        (Ye(r), super(_._wasm_new_pixmap_with_bbox(n.pointer, bt(r), e))),
      n === null && (Ye(r), super(_._wasm_new_pixmap_with_bbox(0, bt(r), e))));
  }
  getBounds() {
    let n = _._wasm_pixmap_get_x(this.pointer),
      r = _._wasm_pixmap_get_y(this.pointer),
      e = _._wasm_pixmap_get_w(this.pointer),
      f = _._wasm_pixmap_get_h(this.pointer);
    return [n, r, n + e, r + f];
  }
  clear(n) {
    typeof n > "u"
      ? _._wasm_clear_pixmap(this.pointer)
      : _._wasm_clear_pixmap_with_value(this.pointer, n);
  }
  getWidth() {
    return _._wasm_pixmap_get_w(this.pointer);
  }
  getHeight() {
    return _._wasm_pixmap_get_h(this.pointer);
  }
  getX() {
    return _._wasm_pixmap_get_x(this.pointer);
  }
  getY() {
    return _._wasm_pixmap_get_y(this.pointer);
  }
  getStride() {
    return _._wasm_pixmap_get_stride(this.pointer);
  }
  getNumberOfComponents() {
    return _._wasm_pixmap_get_n(this.pointer);
  }
  getAlpha() {
    return _._wasm_pixmap_get_alpha(this.pointer);
  }
  getXResolution() {
    return _._wasm_pixmap_get_xres(this.pointer);
  }
  getYResolution() {
    return _._wasm_pixmap_get_yres(this.pointer);
  }
  setResolution(n, r) {
    (_._wasm_pixmap_set_xres(this.pointer, n),
      _._wasm_pixmap_set_yres(this.pointer, r));
  }
  getColorSpace() {
    let n = _._wasm_pixmap_get_colorspace(this.pointer);
    return n ? new Q(_._wasm_keep_colorspace(n)) : null;
  }
  getPixels() {
    let n = _._wasm_pixmap_get_stride(this.pointer),
      r = _._wasm_pixmap_get_h(this.pointer),
      e = _._wasm_pixmap_get_samples(this.pointer);
    return new Uint8ClampedArray(_.HEAPU8.buffer, e, n * r);
  }
  asPNG() {
    let n = _._wasm_new_buffer_from_pixmap_as_png(this.pointer);
    try {
      return Io(n);
    } finally {
      _._wasm_drop_buffer(n);
    }
  }
  asPSD() {
    let n = _._wasm_new_buffer_from_pixmap_as_psd(this.pointer);
    try {
      return Io(n);
    } finally {
      _._wasm_drop_buffer(n);
    }
  }
  asPAM() {
    let n = _._wasm_new_buffer_from_pixmap_as_pam(this.pointer);
    try {
      return Io(n);
    } finally {
      _._wasm_drop_buffer(n);
    }
  }
  asJPEG(n, r = !1) {
    let e = _._wasm_new_buffer_from_pixmap_as_jpeg(this.pointer, n, r);
    try {
      return Io(e);
    } finally {
      _._wasm_drop_buffer(e);
    }
  }
  invert() {
    _._wasm_invert_pixmap(this.pointer);
  }
  invertLuminance() {
    _._wasm_invert_pixmap_luminance(this.pointer);
  }
  gamma(n) {
    _._wasm_gamma_pixmap(this.pointer, n);
  }
  tint(n, r) {
    let e = 0,
      f = 16777215;
    (typeof n == "number"
      ? (e = n)
      : n instanceof Array &&
        n.length === 3 &&
        (e = ((n[0] * 255) << 16) | ((n[1] * 255) << 8) | (n[2] * 255)),
      typeof r == "number"
        ? (f = r)
        : r instanceof Array &&
          r.length === 3 &&
          (r = ((r[0] * 255) << 16) | ((r[1] * 255) << 8) | (r[2] * 255)),
      _._wasm_tint_pixmap(this.pointer, e, f));
  }
  convertToColorSpace(n, r = !1) {
    return (
      P(n, Q),
      P(r, "boolean"),
      new o(_._wasm_convert_pixmap(this.pointer, n.pointer, r))
    );
  }
  warp(n, r, e) {
    let f = n.flat();
    return (
      Lc(f),
      P(r, "number"),
      P(e, "number"),
      new o(_._wasm_warp_pixmap(this.pointer, Mc(f), r, e))
    );
  }
};
$t._drop = _._wasm_drop_pixmap;
var qn = class extends Fe {
  getBounds() {
    return ht(_._wasm_bound_shade(this.pointer));
  }
};
qn._drop = _._wasm_drop_shade;
var tn = class o extends Fe {
  walk(n) {
    let r = _._wasm_stext_page_get_first_block(this.pointer);
    for (; r;) {
      let e = _._wasm_stext_block_get_type(r),
        f = ht(_._wasm_stext_block_get_bbox(r));
      if (e === 0) {
        n.beginTextBlock && n.beginTextBlock(f);
        let p = _._wasm_stext_block_get_first_line(r);
        for (; p;) {
          let d = ht(_._wasm_stext_line_get_bbox(p)),
            l = _._wasm_stext_line_get_wmode(p),
            g = Ht(_._wasm_stext_line_get_dir(p));
          if ((n.beginLine && n.beginLine(d, l, g), n.onChar)) {
            let w = _._wasm_stext_line_get_first_char(p);
            for (; w;) {
              let D = String.fromCharCode(_._wasm_stext_char_get_c(w)),
                I = Ht(_._wasm_stext_char_get_origin(w)),
                E = new ve(_._wasm_stext_char_get_font(w)),
                N = _._wasm_stext_char_get_size(w),
                L = Hr(_._wasm_stext_char_get_quad(w)),
                R = Ec(_._wasm_stext_char_get_argb(w)),
                H = _._wasm_stext_char_get_bidi(w);
              (n.onChar(D, I, E, N, L, R, H),
                (w = _._wasm_stext_char_get_next(w)));
            }
          }
          (n.endLine && n.endLine(), (p = _._wasm_stext_line_get_next(p)));
        }
        n.endTextBlock && n.endTextBlock();
      } else if (e === 1) {
        if (n.onImageBlock) {
          let p = Xe(_._wasm_stext_block_get_transform(r)),
            d = new it(_._wasm_stext_block_get_image(r));
          n.onImageBlock(f, p, d);
        }
      } else if (e !== 2) {
        if (e === 3 && n.onVector) {
          let p = _._wasm_stext_block_get_v_flags(r),
            d = { isStroked: !!(p & 1), isRectangle: !!(p & 2) },
            l = Ec(_._wasm_stext_block_get_v_argb(r));
          n.onVector(f, d, l);
        }
      }
      r = _._wasm_stext_block_get_next(r);
    }
  }
  asJSON(n = 1) {
    return Vn(_._wasm_print_stext_page_as_json(this.pointer, n));
  }
  asHTML(n) {
    return Vn(_._wasm_print_stext_page_as_html(this.pointer, n));
  }
  asText() {
    return Vn(_._wasm_print_stext_page_as_text(this.pointer));
  }
  snap(n, r, e) {
    let f = ct(e, o.SELECT_MODE);
    return Hr(_._wasm_snap_selection(this.pointer, Tn(n), Gr(r), f));
  }
  copy(n, r) {
    return Vn(_._wasm_copy_selection(this.pointer, Tn(n), Gr(r)));
  }
  highlight(n, r, e = 100) {
    let f = 0,
      p = [];
    try {
      f = wt(32 * e);
      let d = _._wasm_highlight_selection(this.pointer, Tn(n), Gr(r), f, e);
      for (let l = 0; l < d; ++l) p.push(Hr(f + l * 32));
    } finally {
      Jn(f);
    }
    return p;
  }
  search(n, r) {
    return ci(_._wasm_search_stext_page, this.pointer, n, r);
  }
};
tn._drop = _._wasm_drop_stext_page;
tn.SELECT_MODE = ["chars", "words", "lines"];
tn.SELECT_CHARS = "chars";
tn.SELECT_WORDS = "words";
tn.SELECT_LINES = "lines";
var ie = class o extends Fe {
  constructor(n) {
    if (typeof n == "number") super(n);
    else {
      let r = wu++;
      (Ee.set(r, n), super(_._wasm_new_js_device(r)));
    }
  }
  fillPath(n, r, e, f, p, d) {
    (P(n, vt),
      oe(e),
      P(f, Q),
      dr(p),
      _._wasm_fill_path(
        this.pointer,
        n.pointer,
        r,
        fe(e),
        f.pointer,
        Ut(p),
        d,
      ));
  }
  strokePath(n, r, e, f, p, d) {
    (P(n, vt),
      P(r, rt),
      oe(e),
      P(f, Q),
      dr(p),
      _._wasm_stroke_path(
        this.pointer,
        n.pointer,
        r.pointer,
        fe(e),
        f.pointer,
        Ut(p),
        d,
      ));
  }
  clipPath(n, r, e) {
    (P(n, vt), oe(e), _._wasm_clip_path(this.pointer, n.pointer, r, fe(e)));
  }
  clipStrokePath(n, r, e) {
    (P(n, vt),
      P(r, rt),
      oe(e),
      _._wasm_clip_stroke_path(this.pointer, n.pointer, r.pointer, fe(e)));
  }
  fillText(n, r, e, f, p) {
    (P(n, lt),
      oe(r),
      P(e, Q),
      dr(f),
      _._wasm_fill_text(this.pointer, n.pointer, fe(r), e.pointer, Ut(f), p));
  }
  strokeText(n, r, e, f, p, d) {
    (P(n, lt),
      P(r, rt),
      oe(e),
      P(f, Q),
      dr(p),
      _._wasm_stroke_text(
        this.pointer,
        n.pointer,
        r.pointer,
        fe(e),
        f.pointer,
        Ut(p),
        d,
      ));
  }
  clipText(n, r) {
    (P(n, lt), oe(r), _._wasm_clip_text(this.pointer, n.pointer, fe(r)));
  }
  clipStrokeText(n, r, e) {
    (P(n, lt),
      P(r, rt),
      oe(e),
      _._wasm_clip_stroke_text(this.pointer, n.pointer, r.pointer, fe(e)));
  }
  ignoreText(n, r) {
    (P(n, lt), oe(r), _._wasm_ignore_text(this.pointer, n.pointer, fe(r)));
  }
  fillShade(n, r, e) {
    (P(n, qn), oe(r), _._wasm_fill_shade(this.pointer, n.pointer, fe(r), e));
  }
  fillImage(n, r, e) {
    (P(n, it), oe(r), _._wasm_fill_image(this.pointer, n.pointer, fe(r), e));
  }
  fillImageMask(n, r, e, f, p) {
    (P(n, it),
      oe(r),
      P(e, Q),
      dr(f),
      _._wasm_fill_image_mask(
        this.pointer,
        n.pointer,
        fe(r),
        e.pointer,
        Ut(f),
        p,
      ));
  }
  clipImageMask(n, r) {
    (P(n, it), oe(r), _._wasm_clip_image_mask(this.pointer, n.pointer, fe(r)));
  }
  popClip() {
    _._wasm_pop_clip(this.pointer);
  }
  beginMask(n, r, e, f) {
    (Ye(n),
      P(e, Q),
      dr(f),
      _._wasm_begin_mask(this.pointer, bt(n), r, e.pointer, Ut(f)));
  }
  endMask() {
    _._wasm_end_mask(this.pointer);
  }
  beginGroup(n, r, e, f, p, d) {
    (Ye(n), P(r, Q));
    let l = ct(p, o.BLEND_MODES);
    _._wasm_begin_group(this.pointer, bt(n), r.pointer, e, f, l, d);
  }
  endGroup() {
    _._wasm_end_group(this.pointer);
  }
  beginTile(n, r, e, f, p, d, l) {
    return (
      Ye(n),
      Ye(r),
      oe(p),
      _._wasm_begin_tile(this.pointer, bt(n), mu(r), e, f, fe(p), d, l)
    );
  }
  endTile() {
    _._wasm_end_tile(this.pointer);
  }
  beginLayer(n) {
    _._wasm_begin_layer(this.pointer, K(n));
  }
  endLayer() {
    _._wasm_end_layer(this.pointer);
  }
  close() {
    _._wasm_close_device(this.pointer);
  }
};
ie._drop = _._wasm_drop_device;
ie.BLEND_MODES = [
  "Normal",
  "Multiply",
  "Screen",
  "Overlay",
  "Darken",
  "Lighten",
  "ColorDodge",
  "ColorBurn",
  "HardLight",
  "SoftLight",
  "Difference",
  "Exclusion",
  "Hue",
  "Saturation",
  "Color",
  "Luminosity",
];
ie.BLEND_NORMAL = "Normal";
ie.BLEND_MULTIPLY = "Multiply";
ie.BLEND_SCREEN = "Screen";
ie.BLEND_OVERLAY = "Overlay";
ie.BLEND_DARKEN = "Darken";
ie.BLEND_LIGHTEN = "Lighten";
ie.BLEND_COLOR_DODGE = "ColorDodge";
ie.BLEND_COLOR_BURN = "ColorBurn";
ie.BLEND_HARD_LIGHT = "HardLight";
ie.BLEND_SOFT_LIGHT = "SoftLight";
ie.BLEND_DIFFERENCE = "Difference";
ie.BLEND_EXCLUSION = "Exclusion";
ie.BLEND_HUE = "Hue";
ie.BLEND_SATURATION = "Saturation";
ie.BLEND_COLOR = "Color";
ie.BLEND_LUMINOSITY = "Luminosity";
var Po = class extends ie {
    constructor(n, r) {
      (oe(n), P(r, $t), super(_._wasm_new_draw_device(fe(n), r.pointer)));
    }
  },
  So = class extends ie {
    constructor(n) {
      (P(n, In), super(_._wasm_new_display_list_device(n.pointer)));
    }
  },
  $r = class extends Fe {
    constructor(n, r, e) {
      ((e = Jr(e)),
        super(_._wasm_new_document_writer_with_buffer(Wt(n), K(r), Vr(e))));
    }
    beginPage(n) {
      return (
        Ye(n),
        new ie(_._wasm_keep_device(_._wasm_begin_page(this.pointer, bt(n))))
      );
    }
    endPage() {
      _._wasm_end_page(this.pointer);
    }
    close() {
      _._wasm_close_document_writer(this.pointer);
    }
  };
$r._drop = _._wasm_drop_document_writer;
var Dt = class {
  constructor(
    n = 0,
    r = 0,
    e = "Fit",
    f = NaN,
    p = NaN,
    d = NaN,
    l = NaN,
    g = NaN,
  ) {
    ((this.chapter = n),
      (this.page = r),
      (this.type = e),
      (this.x = f),
      (this.y = p),
      (this.width = d),
      (this.height = l),
      (this.zoom = g));
  }
};
Dt.LINK_DEST = ["Fit", "FitB", "FitH", "FitBH", "FitV", "FitBV", "FitR", "XYZ"];
Dt.FIT = "Fit";
Dt.FIT_B = "FitB";
Dt.FIT_H = "FitH";
Dt.FIT_BH = "FitBH";
Dt.FIT_V = "FitV";
Dt.FIT_BV = "FitBV";
Dt.FIT_R = "FitR";
Dt.XYZ = "XYZ";
var ge = class o extends Fe {
  static openDocument(n, r) {
    let e = 0,
      f = !1;
    if (typeof n == "string")
      if (((r = n), Et)) n = Et.readFileSync(n);
      else throw new Error("missing 'fs' module");
    else typeof r > "u" && (r = "application/pdf");
    if (
      (P(r, "string"),
      (n instanceof ArrayBuffer || n instanceof Uint8Array) &&
        ((n = new yt(n)), (f = !0)),
      n instanceof yt)
    )
      e = _._wasm_open_document_with_buffer(K(r), n.pointer);
    else if (n instanceof gr)
      e = _._wasm_open_document_with_stream(K(r), n.pointer);
    else throw new Error("not a Buffer or Stream");
    f && n.destroy();
    let p = _._wasm_pdf_document_from_fz_document(e);
    return p ? new ot(p) : new o(e);
  }
  formatLinkURI(n) {
    return Vn(
      _._wasm_format_link_uri(
        this.pointer,
        n.chapter | 0,
        n.page | 0,
        ct(n.type, Dt.LINK_DEST),
        +n.x,
        +n.y,
        +n.width,
        +n.height,
        +n.zoom,
      ),
    );
  }
  asPDF() {
    return this instanceof ot ? this : null;
  }
  isPDF() {
    return this instanceof ot;
  }
  needsPassword() {
    return !!_._wasm_needs_password(this.pointer);
  }
  authenticatePassword(n) {
    return _._wasm_authenticate_password(this.pointer, K(n));
  }
  hasPermission(n) {
    let r = typeof n == "number" ? n : o.PERMISSION[n];
    return !!_._wasm_has_permission(this.pointer, r);
  }
  getMetaData(n) {
    let r = _._wasm_lookup_metadata(this.pointer, K(n));
    if (r) return _e(r);
  }
  setMetaData(n, r) {
    _._wasm_set_metadata(this.pointer, K(n), Vr(r));
  }
  countPages() {
    return _._wasm_count_pages(this.pointer);
  }
  isReflowable() {
    _._wasm_is_document_reflowable(this.pointer);
  }
  style(n, r) {
    (P(n, "boolean"),
      P(r, "string"),
      _._wasm_style_document(this.pointer, n, K(r)));
  }
  layout(n, r, e) {
    _._wasm_layout_document(this.pointer, n, r, e);
  }
  loadPage(n) {
    let r = _._wasm_load_page(this.pointer, n);
    if (this instanceof ot) {
      let e = _._wasm_pdf_page_from_fz_page(r);
      if (e) return new at(this, e);
    }
    return new mt(r);
  }
  loadOutline() {
    let n = this.pointer;
    function r(f) {
      let p = [];
      for (; f;) {
        let d = _._wasm_outline_get_title(f),
          l = _._wasm_outline_get_uri(f),
          g = _._wasm_outline_get_is_open(f),
          w = { title: d ? _e(d) : void 0, uri: l ? _e(l) : void 0, open: !!g },
          D = _._wasm_outline_get_page(n, f);
        D >= 0 && (w.page = D);
        let I = _._wasm_outline_get_down(f);
        (I && (w.down = r(I)), p.push(w), (f = _._wasm_outline_get_next(f)));
      }
      return p;
    }
    let e = _._wasm_load_outline(n);
    return e ? r(e) : null;
  }
  resolveLink(n) {
    return n instanceof pn
      ? _._wasm_resolve_link(this.pointer, _._wasm_link_get_uri(n.pointer))
      : _._wasm_resolve_link(this.pointer, K(n));
  }
  resolveLinkDestination(n) {
    let r;
    return (
      n instanceof pn
        ? (r = _._wasm_resolve_link_dest(
            this.pointer,
            _._wasm_link_get_uri(n.pointer),
          ))
        : (r = _._wasm_resolve_link_dest(this.pointer, K(n))),
      {
        type: Dt.LINK_DEST[_._wasm_link_dest_get_type(r)],
        chapter: _._wasm_link_dest_get_chapter(r),
        page: _._wasm_link_dest_get_page(r),
        x: _._wasm_link_dest_get_x(r),
        y: _._wasm_link_dest_get_y(r),
        width: _._wasm_link_dest_get_w(r),
        height: _._wasm_link_dest_get_h(r),
        zoom: _._wasm_link_dest_get_zoom(r),
      }
    );
  }
  outlineIterator() {
    return new nn(_._wasm_new_outline_iterator(this.pointer));
  }
};
ge._drop = _._wasm_drop_document;
ge.META_FORMAT = "format";
ge.META_ENCRYPTION = "encryption";
ge.META_INFO_AUTHOR = "info:Author";
ge.META_INFO_TITLE = "info:Title";
ge.META_INFO_SUBJECT = "info:Subject";
ge.META_INFO_KEYWORDS = "info:Keywords";
ge.META_INFO_CREATOR = "info:Creator";
ge.META_INFO_PRODUCER = "info:Producer";
ge.META_INFO_CREATIONDATE = "info:CreationDate";
ge.META_INFO_MODIFICATIONDATE = "info:ModDate";
ge.PERMISSION_PRINT = "print";
ge.PERMISSION_COPY = "copy";
ge.PERMISSION_EDIT = "eedit";
ge.PERMISSION_ANNOTATE = "annotate";
ge.PERMISSION_FORM = "form";
ge.PERMISSION_ACCESSIBILITY = "accessibility";
ge.PERMISSION_ASSEMBLE = "assemble";
ge.PERMISSION_PRINT_HQ = "print-hq";
ge.PERMISSION = {
  print: 112,
  copy: 99,
  edit: 101,
  annotate: 110,
  form: 102,
  accessibility: 121,
  assemble: 97,
  "print-hq": 104,
};
var nn = class extends Fe {
  item() {
    let n = _._wasm_outline_iterator_item(this.pointer);
    if (n) {
      let r = _._wasm_outline_item_get_title(n),
        e = _._wasm_outline_item_get_uri(n),
        f = _._wasm_outline_item_get_is_open(n);
      return { title: r ? _e(r) : void 0, uri: e ? _e(e) : void 0, open: !!f };
    }
    return null;
  }
  next() {
    return _._wasm_outline_iterator_next(this.pointer);
  }
  prev() {
    return _._wasm_outline_iterator_prev(this.pointer);
  }
  up() {
    return _._wasm_outline_iterator_up(this.pointer);
  }
  down() {
    return _._wasm_outline_iterator_down(this.pointer);
  }
  delete() {
    return _._wasm_outline_iterator_delete(this.pointer);
  }
  insert(n) {
    return _._wasm_outline_iterator_insert(
      this.pointer,
      Wr(n.title),
      Eo(n.uri),
      n.open,
    );
  }
  update(n) {
    _._wasm_outline_iterator_update(
      this.pointer,
      Wr(n.title),
      Eo(n.uri),
      n.open,
    );
  }
};
nn._drop = _._wasm_drop_outline_iterator;
nn.ITERATOR_DID_NOT_MOVE = -1;
nn.ITERATOR_AT_ITEM = 0;
nn.ITERATOR_AT_EMPTY = 1;
nn.FLAG_BOLD = 1;
nn.FLAG_ITALIC = 2;
var pn = class extends Fe {
  getBounds() {
    return ht(_._wasm_link_get_rect(this.pointer));
  }
  setBounds(n) {
    (Ye(n), _._wasm_link_set_rect(this.pointer, bt(n)));
  }
  getURI() {
    return _e(_._wasm_link_get_uri(this.pointer));
  }
  setURI(n) {
    (P(n, "string"), _._wasm_link_set_uri(this.pointer, K(n)));
  }
  isExternal() {
    return /^\w[\w+-.]*:/.test(this.getURI());
  }
};
pn._drop = _._wasm_drop_link;
var mt = class o extends Fe {
  isPDF() {
    return this instanceof at;
  }
  getBounds(n = "CropBox") {
    let r = ct(n, o.BOXES);
    return ht(_._wasm_bound_page(this.pointer, r));
  }
  getLabel() {
    return _e(_._wasm_page_label(this.pointer));
  }
  run(n, r) {
    (P(n, ie), oe(r), _._wasm_run_page(this.pointer, n.pointer, fe(r)));
  }
  runPageContents(n, r) {
    (P(n, ie),
      oe(r),
      _._wasm_run_page_contents(this.pointer, n.pointer, fe(r)));
  }
  runPageAnnots(n, r) {
    (P(n, ie), oe(r), _._wasm_run_page_annots(this.pointer, n.pointer, fe(r)));
  }
  runPageWidgets(n, r) {
    (P(n, ie), oe(r), _._wasm_run_page_widgets(this.pointer, n.pointer, fe(r)));
  }
  toPixmap(n, r, e = !1, f = !0) {
    (P(r, Q), oe(n));
    let p;
    return (
      f
        ? (p = _._wasm_new_pixmap_from_page(this.pointer, fe(n), r.pointer, e))
        : (p = _._wasm_new_pixmap_from_page_contents(
            this.pointer,
            fe(n),
            r.pointer,
            e,
          )),
      new $t(p)
    );
  }
  toDisplayList(n = !0) {
    let r;
    return (
      n
        ? (r = _._wasm_new_display_list_from_page(this.pointer))
        : (r = _._wasm_new_display_list_from_page_contents(this.pointer)),
      new In(r)
    );
  }
  toStructuredText(n) {
    return (
      (n = Jr(n)),
      new tn(_._wasm_new_stext_page_from_page(this.pointer, K(n)))
    );
  }
  getLinks() {
    let n = [],
      r = _._wasm_load_links(this.pointer);
    for (; r;)
      (n.push(new pn(_._wasm_keep_link(r))), (r = _._wasm_link_get_next(r)));
    return n;
  }
  createLink(n, r) {
    return (Ye(n), new pn(_._wasm_create_link(this.pointer, bt(n), K(r))));
  }
  deleteLink(n) {
    (P(n, pn), _._wasm_delete_link(this.pointer, n.pointer));
  }
  search(n, r) {
    return ci(_._wasm_search_page, this.pointer, n, r);
  }
};
mt._drop = _._wasm_drop_page;
mt.BOXES = ["MediaBox", "CropBox", "BleedBox", "TrimBox", "ArtBox"];
mt.MEDIA_BOX = "MediaBox";
mt.CROP_BOX = "CropBox";
mt.BLEED_BOX = "BleedBox";
mt.TRIM_BOX = "TrimBox";
mt.ART_BOX = "ArtBox";
var ot = class o extends ge {
  constructor(n) {
    if (typeof n > "u") super(_._wasm_pdf_create_document());
    else if (typeof n == "number") super(n);
    else if (n instanceof o)
      (super(n.pointer), _._wasm_keep_document(this.pointer));
    else {
      let r = ge.openDocument(n, "application/pdf");
      if (r instanceof o) return r;
      throw new Error("not a PDF document");
    }
  }
  loadPage(n) {
    return super.loadPage(n);
  }
  _fromPDFObjectNew(n) {
    return n === 0 ? ze.Null : new ze(this, n);
  }
  _fromPDFObjectKeep(n) {
    return n === 0 ? ze.Null : new ze(this, _._wasm_pdf_keep_obj(n));
  }
  _toPDFObject(n) {
    if (n instanceof ze) return n;
    if (n == null) return this.newNull();
    if (typeof n == "string")
      return n.startsWith("(") && n.endsWith(")")
        ? this.newString(n.slice(1, -1))
        : this.newName(n);
    if (typeof n == "number")
      return n === (n | 0) ? this.newInteger(n) : this.newReal(n);
    if (typeof n == "boolean") return this.newBoolean(n);
    if (n instanceof Array) {
      let r = this.newArray();
      for (let e of n) r.push(e);
      return r;
    }
    if (n instanceof Object) {
      let r = this.newDictionary();
      for (let e in n) r.put(e, n[e]);
      return r;
    }
    throw new TypeError("cannot convert value to PDFObject");
  }
  _PDFOBJ(n) {
    return this._toPDFObject(n).pointer;
  }
  getVersion() {
    return _._wasm_pdf_version(this.pointer);
  }
  getLanguage() {
    return jc(_._wasm_pdf_document_language(this.pointer));
  }
  setLanguage(n) {
    _._wasm_pdf_set_document_language(this.pointer, K(n));
  }
  countObjects() {
    return _._wasm_pdf_xref_len(this.pointer);
  }
  getTrailer() {
    return new ze(this, _._wasm_pdf_trailer(this.pointer));
  }
  createObject() {
    let n = _._wasm_pdf_create_object(this.pointer);
    return this._fromPDFObjectNew(_._wasm_pdf_new_indirect(this.pointer, n));
  }
  newNull() {
    return ze.Null;
  }
  newBoolean(n) {
    return this._fromPDFObjectNew(_._wasm_pdf_new_bool(n));
  }
  newInteger(n) {
    return this._fromPDFObjectNew(_._wasm_pdf_new_int(n));
  }
  newReal(n) {
    return this._fromPDFObjectNew(_._wasm_pdf_new_real(n));
  }
  newName(n) {
    return this._fromPDFObjectNew(_._wasm_pdf_new_name(K(n)));
  }
  newString(n) {
    return this._fromPDFObjectNew(_._wasm_pdf_new_text_string(K(n)));
  }
  newByteString(n) {
    (n instanceof Array && (n = Uint8Array.from(n)), P(n, Uint8Array));
    let r = n.byteLength,
      e = wt(r);
    _.HEAPU8.set(n, e);
    try {
      return this._fromPDFObjectNew(_._wasm_pdf_new_string(e, r));
    } finally {
      Jn(e);
    }
  }
  newIndirect(n) {
    return this._fromPDFObjectNew(_._wasm_pdf_new_indirect(this.pointer, n));
  }
  newArray() {
    return this._fromPDFObjectNew(_._wasm_pdf_new_array(this.pointer));
  }
  newDictionary() {
    return this._fromPDFObjectNew(_._wasm_pdf_new_dict(this.pointer));
  }
  deleteObject(n) {
    (n instanceof ze ? (n = n.asIndirect()) : P(n, "number"),
      _._wasm_pdf_delete_object(this.pointer, n));
  }
  addObject(n) {
    return this._fromPDFObjectNew(
      _._wasm_pdf_add_object(this.pointer, this._PDFOBJ(n)),
    );
  }
  addStream(n, r) {
    return this._fromPDFObjectNew(
      _._wasm_pdf_add_stream(this.pointer, Wt(n), this._PDFOBJ(r), 0),
    );
  }
  addRawStream(n, r) {
    return this._fromPDFObjectNew(
      _._wasm_pdf_add_stream(this.pointer, Wt(n), this._PDFOBJ(r), 1),
    );
  }
  newGraftMap() {
    return new mr(this, _._wasm_pdf_new_graft_map(this.pointer));
  }
  graftObject(n) {
    return (
      P(n, ze),
      this._fromPDFObjectNew(_._wasm_pdf_graft_object(this.pointer, n.pointer))
    );
  }
  graftPage(n, r, e) {
    (P(n, "number"),
      P(r, o),
      P(e, "number"),
      _._wasm_pdf_graft_page(this.pointer, n, r.pointer, e));
  }
  addSimpleFont(n, r = "Latin") {
    P(n, ve);
    var e = ct(r, ve.SIMPLE_ENCODING);
    return this._fromPDFObjectNew(
      _._wasm_pdf_add_simple_font(this.pointer, n.pointer, e),
    );
  }
  addCJKFont(n, r, e = 0, f = !0) {
    return (
      P(n, ve),
      typeof r == "string" && (r = ve.CJK_ORDERING_BY_LANG[r]),
      this._fromPDFObjectNew(
        _._wasm_pdf_add_cjk_font(this.pointer, n.pointer, r, e, f),
      )
    );
  }
  addFont(n) {
    return (
      P(n, ve),
      this._fromPDFObjectNew(_._wasm_pdf_add_cid_font(this.pointer, n.pointer))
    );
  }
  addImage(n) {
    return (
      P(n, it),
      this._fromPDFObjectNew(_._wasm_pdf_add_image(this.pointer, n.pointer))
    );
  }
  loadImage(n) {
    return (P(n, ze), new it(_._wasm_pdf_load_image(this.pointer, n.pointer)));
  }
  findPage(n) {
    return (
      P(n, "number"),
      this._fromPDFObjectKeep(_._wasm_pdf_lookup_page_obj(this.pointer, n))
    );
  }
  setPageTreeCache(n) {
    (P(n, "boolean"), _._wasm_pdf_set_page_tree_cache(this.pointer, n));
  }
  addPage(n, r, e, f) {
    return (
      Ye(n),
      P(r, "number"),
      this._fromPDFObjectNew(
        _._wasm_pdf_add_page(this.pointer, bt(n), r, this._PDFOBJ(e), Wt(f)),
      )
    );
  }
  insertPage(n, r) {
    (P(n, "number"), _._wasm_pdf_insert_page(this.pointer, n, this._PDFOBJ(r)));
  }
  deletePage(n) {
    (P(n, "number"), _._wasm_pdf_delete_page(this.pointer, n));
  }
  isEmbeddedFile(n) {
    return (P(n, ze), !!_._wasm_pdf_is_embedded_file(n.pointer));
  }
  addEmbeddedFile(n, r, e, f, p, d = !1) {
    return (
      P(n, "string"),
      P(r, "string"),
      P(f, Date),
      P(p, Date),
      P(d, "boolean"),
      this._fromPDFObjectNew(
        _._wasm_pdf_add_embedded_file(
          this.pointer,
          K(n),
          Vr(r),
          Wt(e),
          (f.getTime() / 1e3) | 0,
          (p.getTime() / 1e3) | 0,
          d,
        ),
      )
    );
  }
  getFilespecParams(n) {
    P(n, ze);
    let r = _._wasm_pdf_get_filespec_params(n.pointer);
    return {
      filename: _e(_._wasm_pdf_filespec_params_get_filename(r)),
      mimetype: _e(_._wasm_pdf_filespec_params_get_mimetype(r)),
      size: _._wasm_pdf_filespec_params_get_filename(r),
      creationDate: new Date(_._wasm_pdf_filespec_params_get_created(r) * 1e3),
      modificationDate: new Date(
        _._wasm_pdf_filespec_params_get_modified(r) * 1e3,
      ),
    };
  }
  getEmbeddedFileContents(n) {
    P(n, ze);
    let r = _._wasm_pdf_load_embedded_file_contents(n.pointer);
    return r ? new yt(r) : null;
  }
  getEmbeddedFiles() {
    function n(r, e) {
      var f, p;
      if (e.isDictionary()) {
        var d = e.get("Names");
        if (d)
          for (f = 0, p = d.length; f < p; f += 2)
            r[d.get(f + 0).asString()] = d.get(f + 1);
        var l = e.get("Kids");
        if (l) for (f = 0, p = l.length; f < p; f += 1) n(r, l.get(f));
      }
      return r;
    }
    return n({}, this.getTrailer().get("Root", "Names", "EmbeddedFiles"));
  }
  loadNameTree(n) {
    function r(p, d) {
      var l = d.get("Kids");
      if (l && l.isArray())
        for (var g = 0; g < l.length; g += 1) r(p, l.get(g));
      var w = d.get("Names");
      if (w && w.isArray())
        for (var g = 0; g < w.length; g += 2)
          p[w.get(g).asString()] = w.get(g + 1);
    }
    var e = this.getTrailer().get("Root").get("Names").get(n),
      f = {};
    return (e.isDictionary() && r(f, e), f);
  }
  insertEmbeddedFile(n, r) {
    var e = this.getEmbeddedFiles();
    ((e[n] = r), this._rewriteEmbeddedFiles(e));
  }
  deleteEmbeddedFile(n) {
    var r = this.getEmbeddedFiles();
    (delete r[n], this._rewriteEmbeddedFiles(r));
  }
  _rewriteEmbeddedFiles(n) {
    var r = Object.keys(n);
    r.sort();
    var e = this.getTrailer().get("Root"),
      f = e.get("Names");
    f.isDictionary() || (f = e.put("Names", this.newDictionary()));
    var p = f.put("EmbeddedFiles", this.newDictionary()),
      d = p.put("Names", this.newArray());
    for (var l of r) (d.push(this.newString(l)), d.push(n[l]));
  }
  saveToBuffer(n) {
    return (
      (n = Jr(n)),
      new yt(_._wasm_pdf_write_document_buffer(this.pointer, K(n)))
    );
  }
  save(n, r) {
    if (Et) Et.writeFileSync(n, this.saveToBuffer(r).asUint8Array());
    else throw new Error("missing 'fs' module");
  }
  setPageLabels(n, r = "D", e = "", f = 1) {
    _._wasm_pdf_set_page_labels(this.pointer, n, r.charCodeAt(0), K(e), f);
  }
  deletePageLabels(n) {
    _._wasm_pdf_delete_page_labels(this.pointer, n);
  }
  wasRepaired() {
    return !!_._wasm_pdf_was_repaired(this.pointer);
  }
  hasUnsavedChanges() {
    return !!_._wasm_pdf_has_unsaved_changes(this.pointer);
  }
  countVersions() {
    return _._wasm_pdf_count_versions(this.pointer);
  }
  countUnsavedVersions() {
    return _._wasm_pdf_count_unsaved_versions(this.pointer);
  }
  validateChangeHistory() {
    return _._wasm_pdf_validate_change_history(this.pointer);
  }
  canBeSavedIncrementally() {
    return !!_._wasm_pdf_can_be_saved_incrementally(this.pointer);
  }
  enableJournal() {
    _._wasm_pdf_enable_journal(this.pointer);
  }
  getJournal() {
    let n = _._wasm_pdf_undoredo_state_position(this.pointer),
      r = _._wasm_pdf_undoredo_state_count(this.pointer),
      e = [];
    for (let f = 0; f < r; ++f)
      e.push(_e(_._wasm_pdf_undoredo_step(this.pointer, f)));
    return { position: n, steps: e };
  }
  beginOperation(n) {
    _._wasm_pdf_begin_operation(this.pointer, K(n));
  }
  beginImplicitOperation() {
    _._wasm_pdf_begin_implicit_operation(this.pointer);
  }
  endOperation() {
    _._wasm_pdf_end_operation(this.pointer);
  }
  abandonOperation() {
    _._wasm_pdf_abandon_operation(this.pointer);
  }
  canUndo() {
    return !!_._wasm_pdf_can_undo(this.pointer);
  }
  canRedo() {
    return !!_._wasm_pdf_can_redo(this.pointer);
  }
  undo() {
    _._wasm_pdf_undo(this.pointer);
  }
  redo() {
    _._wasm_pdf_redo(this.pointer);
  }
  isJSSupported() {
    return !!_._wasm_pdf_js_supported(this.pointer);
  }
  enableJS() {
    _._wasm_pdf_enable_js(this.pointer);
  }
  disableJS() {
    _._wasm_pdf_disable_js(this.pointer);
  }
  setJSEventListener(n) {
    throw "TODO";
  }
  rearrangePages(n) {
    let r = n.length,
      e = wt(r << 2);
    for (let f = 0; f < r; ++f) _.HEAPU32[(e >> 2) + f] = n[f] || 0;
    try {
      _._wasm_pdf_rearrange_pages(this.pointer, r, e);
    } finally {
      Jn(e);
    }
  }
  subsetFonts() {
    _._wasm_pdf_subset_fonts(this.pointer);
  }
  bake(n = !0, r = !0) {
    _._wasm_pdf_bake_document(this.pointer, n, r);
  }
  countLayerConfigs() {
    return _._wasm_pdf_count_layer_configs(this.pointer);
  }
  getLayerConfigCreator(n) {
    return _e(_._wasm_pdf_layer_config_creator(this.pointer, n));
  }
  getLayerConfigName(n) {
    return _e(_._wasm_pdf_layer_config_name(this.pointer, n));
  }
  selectLayerConfig(n) {
    _._wasm_pdf_select_layer_config(this.pointer, n);
  }
  countLayerConfigUIs() {
    return _._wasm_pdf_count_layer_config_uis(this.pointer);
  }
  getLayerConfigUIInfo(n) {
    return bu(_._wasm_pdf_layer_config_ui_info(this.pointer, n));
  }
  countLayers() {
    return _._wasm_pdf_count_layers(this.pointer);
  }
  isLayerVisible(n) {
    return !!_._wasm_pdf_layer_is_enabled(this.pointer, n);
  }
  setLayerVisible(n, r) {
    _._wasm_pdf_enable_layer(this.pointer, n, Number(r));
  }
  getLayerName(n) {
    return _e(_._wasm_pdf_layer_name(this.pointer, n));
  }
  resetForm(n, r) {
    _._wasm_pdf_reset_form(this.pointer, this._PDFOBJ(n), Number(r));
  }
};
ot.PAGE_LABEL_NONE = "\0";
ot.PAGE_LABEL_DECIMAL = "D";
ot.PAGE_LABEL_ROMAN_UC = "R";
ot.PAGE_LABEL_ROMAN_LC = "r";
ot.PAGE_LABEL_ALPHA_UC = "A";
ot.PAGE_LABEL_ALPHA_LC = "a";
var at = class extends mt {
  constructor(n, r) {
    (super(r), (this._doc = n), (this._annots = null), (this._widgets = null));
  }
  getObject() {
    return this._doc._fromPDFObjectKeep(_._wasm_pdf_page_get_obj(this.pointer));
  }
  getTransform() {
    return Xe(_._wasm_pdf_page_transform(this.pointer));
  }
  setPageBox(n, r) {
    let e = ct(n, mt.BOXES);
    (Ye(r), _._wasm_pdf_set_page_box(this.pointer, e, bt(r)));
  }
  toPixmap(n, r, e = !1, f = !0, p = "View", d = "CropBox") {
    (oe(n), P(r, Q));
    let l = ct(d, mt.BOXES),
      g;
    return (
      f
        ? (g = _._wasm_pdf_new_pixmap_from_page_with_usage(
            this.pointer,
            fe(n),
            r.pointer,
            e,
            K(p),
            l,
          ))
        : (g = _._wasm_pdf_new_pixmap_from_page_contents_with_usage(
            this.pointer,
            fe(n),
            r.pointer,
            e,
            K(p),
            l,
          )),
      new $t(g)
    );
  }
  getWidgets() {
    if (!this._widgets) {
      this._widgets = [];
      let n = _._wasm_pdf_first_widget(this.pointer);
      for (; n;)
        (this._widgets.push(new Pe(this._doc, _._wasm_pdf_keep_annot(n))),
          (n = _._wasm_pdf_next_widget(n)));
    }
    return this._widgets;
  }
  getAnnotations() {
    if (!this._annots) {
      this._annots = [];
      let n = _._wasm_pdf_first_annot(this.pointer);
      for (; n;)
        (this._annots.push(new Ae(this._doc, _._wasm_pdf_keep_annot(n))),
          (n = _._wasm_pdf_next_annot(n)));
    }
    return this._annots;
  }
  createAnnotation(n) {
    let r = ct(n, Ae.ANNOT_TYPES),
      e = new Ae(this._doc, _._wasm_pdf_create_annot(this.pointer, r));
    return (this._annots && this._annots.push(e), e);
  }
  deleteAnnotation(n) {
    if (
      (P(n, Ae),
      _._wasm_pdf_delete_annot(this.pointer, n.pointer),
      this._annots)
    ) {
      let r = this._annots.indexOf(n);
      r >= 0 && this._annots.splice(r, 1);
    }
  }
  applyRedactions(n = !0, r = 2, e = 1, f = 0) {
    _._wasm_pdf_redact_page(this.pointer, Number(n), r, e, f);
  }
  update() {
    return !!_._wasm_pdf_update_page(this.pointer);
  }
};
at.REDACT_IMAGE_NONE = 0;
at.REDACT_IMAGE_REMOVE = 1;
at.REDACT_IMAGE_PIXELS = 2;
at.REDACT_IMAGE_UNLESS_INVISIBLE = 3;
at.REDACT_LINE_ART_NONE = 0;
at.REDACT_LINE_ART_REMOVE_IF_COVERED = 1;
at.REDACT_LINE_ART_REMOVE_IF_TOUCHED = 2;
at.REDACT_TEXT_REMOVE = 0;
at.REDACT_TEXT_NONE = 1;
var ze = class o extends Fe {
  constructor(n, r) {
    (super(_._wasm_pdf_keep_obj(r)), (this._doc = n));
  }
  isNull() {
    return this === o.Null;
  }
  isIndirect() {
    return !!_._wasm_pdf_is_indirect(this.pointer);
  }
  isBoolean() {
    return !!_._wasm_pdf_is_bool(this.pointer);
  }
  isInteger() {
    return !!_._wasm_pdf_is_int(this.pointer);
  }
  isReal() {
    return !!_._wasm_pdf_is_real(this.pointer);
  }
  isNumber() {
    return !!_._wasm_pdf_is_number(this.pointer);
  }
  isName() {
    return !!_._wasm_pdf_is_name(this.pointer);
  }
  isString() {
    return !!_._wasm_pdf_is_string(this.pointer);
  }
  isArray() {
    return !!_._wasm_pdf_is_array(this.pointer);
  }
  isDictionary() {
    return !!_._wasm_pdf_is_dict(this.pointer);
  }
  isStream() {
    return !!_._wasm_pdf_is_stream(this.pointer);
  }
  asIndirect() {
    return _._wasm_pdf_to_num(this.pointer);
  }
  asBoolean() {
    return !!_._wasm_pdf_to_bool(this.pointer);
  }
  asNumber() {
    return _._wasm_pdf_to_real(this.pointer);
  }
  asName() {
    return _e(_._wasm_pdf_to_name(this.pointer));
  }
  asString() {
    return _e(_._wasm_pdf_to_text_string(this.pointer));
  }
  asByteString() {
    let n = _._wasm_pdf_to_string(this.pointer, vc),
      r = _.HEAPU32[vc >> 2];
    return _.HEAPU8.slice(n, n + r);
  }
  readStream() {
    return new yt(_._wasm_pdf_load_stream(this.pointer));
  }
  readRawStream() {
    return new yt(_._wasm_pdf_load_raw_stream(this.pointer));
  }
  writeObject(n) {
    if (!this.isIndirect())
      throw new TypeError(
        "can only call PDFObject.writeObject on an indirect reference",
      );
    _._wasm_pdf_update_object(
      this._doc.pointer,
      this.asIndirect(),
      this._doc._PDFOBJ(n),
    );
  }
  writeStream(n) {
    if (!this.isIndirect())
      throw new TypeError(
        "can only call PDFObject.writeStream on an indirect reference",
      );
    _._wasm_pdf_update_stream(this._doc.pointer, this.pointer, Wt(n), 0);
  }
  writeRawStream(n) {
    if (!this.isIndirect())
      throw new TypeError(
        "can only call PDFObject.writeRawStream on an indirect reference",
      );
    _._wasm_pdf_update_stream(this._doc.pointer, this.pointer, Wt(n), 1);
  }
  resolve() {
    return this._doc._fromPDFObjectKeep(
      _._wasm_pdf_resolve_indirect(this.pointer),
    );
  }
  get length() {
    return _._wasm_pdf_array_len(this.pointer);
  }
  set length(n) {
    throw new TypeError("object length is read-only");
  }
  _get(n) {
    let r = this.pointer;
    for (let e of n)
      if (
        (typeof e == "number"
          ? (r = _._wasm_pdf_array_get(r, e))
          : e instanceof o
            ? (r = _._wasm_pdf_dict_get(r, e.pointer))
            : (r = _._wasm_pdf_dict_gets(r, K(e))),
        r === 0)
      )
        break;
    return r;
  }
  get(...n) {
    return this._doc._fromPDFObjectKeep(this._get(n));
  }
  getInheritable(n) {
    return n instanceof o
      ? this._doc._fromPDFObjectKeep(
          _._wasm_pdf_dict_get_inheritable(this.pointer, n.pointer),
        )
      : this._doc._fromPDFObjectKeep(
          _._wasm_pdf_dict_gets_inheritable(this.pointer, K(n)),
        );
  }
  put(n, r) {
    return (
      (r = this._doc._toPDFObject(r)),
      typeof n == "number"
        ? _._wasm_pdf_array_put(this.pointer, n, r.pointer)
        : n instanceof o
          ? _._wasm_pdf_dict_put(this.pointer, n.pointer, r.pointer)
          : _._wasm_pdf_dict_puts(this.pointer, K(n), r.pointer),
      r
    );
  }
  push(n) {
    return (
      (n = this._doc._toPDFObject(n)),
      _._wasm_pdf_array_push(this.pointer, n.pointer),
      n
    );
  }
  delete(n) {
    typeof n == "number"
      ? _._wasm_pdf_array_delete(this.pointer, n)
      : n instanceof o
        ? _._wasm_pdf_dict_del(this.pointer, n.pointer)
        : _._wasm_pdf_dict_dels(this.pointer, K(n));
  }
  valueOf() {
    return this.isNull()
      ? null
      : this.isBoolean()
        ? this.asBoolean()
        : this.isNumber()
          ? this.asNumber()
          : this.isName()
            ? this.asName()
            : this.isString()
              ? this.asString()
              : this.isIndirect()
                ? `${this.asIndirect()} 0 R`
                : this;
  }
  toString(n = !0, r = !0) {
    return Vn(_._wasm_pdf_sprint_obj(this.pointer, n, r));
  }
  forEach(n) {
    if (this.isArray()) {
      let r = this.length;
      for (let e = 0; e < r; ++e) n(this.get(e), e, this);
    } else if (this.isDictionary()) {
      let r = _._wasm_pdf_dict_len(this.pointer);
      for (let e = 0; e < r; ++e) {
        let f = this._doc._fromPDFObjectKeep(
            _._wasm_pdf_dict_get_key(this.pointer, e),
          ),
          p = this._doc._fromPDFObjectKeep(
            _._wasm_pdf_dict_get_val(this.pointer, e),
          );
        n(p, f.asName(), this);
      }
    }
  }
  asJS(n) {
    if (this.isIndirect()) {
      let r = this.asIndirect();
      return n
        ? r in n
          ? n[r]
          : ((n[r] = o.Null), (n[r] = this.resolve().asJS(n)))
        : `${r} 0 R`;
    }
    if (this.isArray()) {
      let r = [];
      return (
        this.forEach((e) => {
          r.push(e.asJS(n));
        }),
        r
      );
    }
    if (this.isDictionary()) {
      let r = {};
      return (
        this.forEach((e, f) => {
          r[f] = e.asJS(n);
        }),
        r
      );
    }
    return this.valueOf();
  }
};
ze._drop = _._wasm_pdf_drop_obj;
ze.Null = new ze(null, 0);
var mr = class extends Fe {
  constructor(n, r) {
    (super(r), (this._doc = n));
  }
  graftObject(n) {
    return (
      P(n, ze),
      this._doc._fromPDFObjectNew(
        _._wasm_pdf_graft_mapped_object(this.pointer, n.pointer),
      )
    );
  }
  graftPage(n, r, e) {
    (P(n, "number"),
      P(r, ot),
      P(e, "number"),
      _._wasm_pdf_graft_mapped_page(this.pointer, n, r.pointer, e));
  }
};
mr._drop = _._wasm_pdf_drop_graft_map;
var Ae = class o extends Fe {
  constructor(n, r) {
    (super(r), (this._doc = n));
  }
  getObject() {
    return this._doc._fromPDFObjectKeep(_._wasm_pdf_annot_obj(this.pointer));
  }
  getBounds() {
    return ht(_._wasm_pdf_bound_annot(this.pointer));
  }
  run(n, r) {
    (P(n, ie), oe(r), _._wasm_pdf_run_annot(this.pointer, n.pointer, fe(r)));
  }
  toPixmap(n, r, e = !1) {
    return (
      oe(n),
      P(r, Q),
      new $t(
        _._wasm_pdf_new_pixmap_from_annot(this.pointer, fe(n), r.pointer, e),
      )
    );
  }
  toDisplayList() {
    return new In(_._wasm_pdf_new_display_list_from_annot(this.pointer));
  }
  update() {
    return !!_._wasm_pdf_update_annot(this.pointer);
  }
  getType() {
    let n = _._wasm_pdf_annot_type(this.pointer);
    return o.ANNOT_TYPES[n] || "Text";
  }
  getLanguage() {
    return jc(_._wasm_pdf_annot_language(this.pointer));
  }
  setLanguage(n) {
    _._wasm_pdf_set_annot_language(this.pointer, K(n));
  }
  getFlags() {
    return _._wasm_pdf_annot_flags(this.pointer);
  }
  setFlags(n) {
    return _._wasm_pdf_set_annot_flags(this.pointer, n);
  }
  getContents() {
    return _e(_._wasm_pdf_annot_contents(this.pointer));
  }
  setContents(n) {
    _._wasm_pdf_set_annot_contents(this.pointer, K(n));
  }
  getName() {
    return _e(_._wasm_pdf_annot_name(this.pointer));
  }
  setName(n) {
    _._wasm_pdf_set_annot_name(this.pointer, K(n));
  }
  getAuthor() {
    return _e(_._wasm_pdf_annot_author(this.pointer));
  }
  setAuthor(n) {
    _._wasm_pdf_set_annot_author(this.pointer, K(n));
  }
  getSubject() {
    return _e(_._wasm_pdf_annot_subject(this.pointer));
  }
  setSubject(n) {
    _._wasm_pdf_set_annot_subject(this.pointer, K(n));
  }
  getCreationDate() {
    return new Date(_._wasm_pdf_annot_creation_date(this.pointer) * 1e3);
  }
  setCreationDate(n) {
    (P(n, Date),
      _._wasm_pdf_set_annot_creation_date(this.pointer, n.getTime() / 1e3));
  }
  getModificationDate() {
    return new Date(_._wasm_pdf_annot_modification_date(this.pointer) * 1e3);
  }
  setModificationDate(n) {
    (P(n, Date),
      _._wasm_pdf_set_annot_modification_date(this.pointer, n.getTime() / 1e3));
  }
  hasRect() {
    return !!_._wasm_pdf_annot_has_rect(this.pointer);
  }
  hasInkList() {
    return !!_._wasm_pdf_annot_has_ink_list(this.pointer);
  }
  hasQuadPoints() {
    return !!_._wasm_pdf_annot_has_quad_points(this.pointer);
  }
  hasVertices() {
    return !!_._wasm_pdf_annot_has_vertices(this.pointer);
  }
  hasLine() {
    return !!_._wasm_pdf_annot_has_line(this.pointer);
  }
  hasInteriorColor() {
    return !!_._wasm_pdf_annot_has_interior_color(this.pointer);
  }
  hasLineEndingStyles() {
    return !!_._wasm_pdf_annot_has_line_ending_styles(this.pointer);
  }
  hasBorder() {
    return !!_._wasm_pdf_annot_has_border(this.pointer);
  }
  hasBorderEffect() {
    return !!_._wasm_pdf_annot_has_border_effect(this.pointer);
  }
  hasIcon() {
    return !!_._wasm_pdf_annot_has_icon_name(this.pointer);
  }
  hasOpen() {
    return !!_._wasm_pdf_annot_has_open(this.pointer);
  }
  hasAuthor() {
    return !!_._wasm_pdf_annot_has_author(this.pointer);
  }
  hasSubject() {
    return !!_._wasm_pdf_annot_has_subject(this.pointer);
  }
  hasFilespec() {
    return !!_._wasm_pdf_annot_has_filespec(this.pointer);
  }
  hasCallout() {
    return !!_._wasm_pdf_annot_has_callout(this.pointer);
  }
  hasRichContents() {
    return !!_._wasm_pdf_annot_has_rich_contents(this.pointer);
  }
  getRect() {
    return ht(_._wasm_pdf_annot_rect(this.pointer));
  }
  setRect(n) {
    (Ye(n), _._wasm_pdf_set_annot_rect(this.pointer, bt(n)));
  }
  getPopup() {
    return ht(_._wasm_pdf_annot_popup(this.pointer));
  }
  setPopup(n) {
    (Ye(n), _._wasm_pdf_set_annot_popup(this.pointer, bt(n)));
  }
  getIsOpen() {
    return !!_._wasm_pdf_annot_is_open(this.pointer);
  }
  setIsOpen(n) {
    (P(n, "boolean"), _._wasm_pdf_set_annot_is_open(this.pointer, n));
  }
  getHiddenForEditing() {
    return !!_._wasm_pdf_annot_hidden_for_editing(this.pointer);
  }
  setHiddenForEditing(n) {
    (P(n, "boolean"),
      _._wasm_pdf_set_annot_hidden_for_editing(this.pointer, n));
  }
  getIcon() {
    return _e(_._wasm_pdf_annot_icon_name(this.pointer));
  }
  setIcon(n) {
    (P(n, "string"), _._wasm_pdf_set_annot_icon_name(this.pointer, K(n)));
  }
  getOpacity() {
    return _._wasm_pdf_annot_opacity(this.pointer);
  }
  setOpacity(n) {
    (P(n, "number"), _._wasm_pdf_set_annot_opacity(this.pointer, n));
  }
  getQuadding() {
    return _._wasm_pdf_annot_quadding(this.pointer);
  }
  setQuadding(n) {
    (P(n, "number"), _._wasm_pdf_set_annot_quadding(this.pointer, n));
  }
  getLine() {
    let n = Ht(_._wasm_pdf_annot_line_1(this.pointer)),
      r = Ht(_._wasm_pdf_annot_line_2(this.pointer));
    return [n, r];
  }
  setLine(n, r) {
    (To(n), To(r), _._wasm_pdf_set_annot_line(this.pointer, Tn(n), Gr(r)));
  }
  getLineEndingStyles() {
    let n = _._wasm_pdf_annot_line_ending_styles_start(this.pointer),
      r = _._wasm_pdf_annot_line_ending_styles_end(this.pointer);
    return {
      start: o.LINE_ENDING[n] || "None",
      end: o.LINE_ENDING[r] || "None",
    };
  }
  setLineEndingStyles(n, r) {
    let e = ct(n, o.LINE_ENDING),
      f = ct(r, o.LINE_ENDING);
    _._wasm_pdf_set_annot_line_ending_styles(this.pointer, e, f);
  }
  getLineCaption() {
    return _._wasm_pdf_annot_line_caption(this.pointer);
  }
  setLineCaption(n) {
    return _._wasm_pdf_set_annot_line_caption(this.pointer, n);
  }
  getLineCaptionOffset() {
    return Ht(_._wasm_pdf_annot_line_caption_offset(this.pointer));
  }
  setLineCaptionOffset(n) {
    return _._wasm_pdf_set_annot_line_caption_offset(this.pointer, Tn(n));
  }
  getLineLeader() {
    return _._wasm_pdf_annot_line_leader(this.pointer);
  }
  getLineLeaderExtension() {
    return _._wasm_pdf_annot_line_leader_extension(this.pointer);
  }
  getLineLeaderOffset() {
    return _._wasm_pdf_annot_line_leader_offset(this.pointer);
  }
  setLineLeader(n) {
    return _._wasm_pdf_set_annot_line_leader(this.pointer, n);
  }
  setLineLeaderExtension(n) {
    return _._wasm_pdf_set_annot_line_leader_extension(this.pointer, n);
  }
  setLineLeaderOffset(n) {
    return _._wasm_pdf_set_annot_line_leader_offset(this.pointer, n);
  }
  getCalloutStyle() {
    let n = _._wasm_pdf_annot_callout_style(this.pointer);
    return o.LINE_ENDING[n] || "None";
  }
  setCalloutStyle(n) {
    let r = ct(n, o.LINE_ENDING);
    _._wasm_pdf_set_annot_callout_style(this.pointer, r);
  }
  getCalloutLine() {
    let n = _._wasm_pdf_annot_callout_line(this.pointer, ut << 2);
    return n == 3
      ? [Ht((ut + 0) << 2), Ht((ut + 1) << 2), Ht((ut + 2) << 2)]
      : n == 2
        ? [Ht((ut + 0) << 2), Ht((ut + 1) << 2)]
        : null;
  }
  setCalloutLine(n) {
    let r = n[0] || [0, 0],
      e = n[1] || [0, 0],
      f = n[2] || [0, 0];
    _._wasm_pdf_set_annot_callout_line(
      this.pointer,
      n.length,
      Tn(r),
      Gr(e),
      hu(f),
    );
  }
  getCalloutPoint() {
    let n = this.getCalloutLine();
    if (n) return n[0];
  }
  setCalloutPoint(n) {
    _._wasm_pdf_set_annot_callout_point(this.pointer, Tn(n));
  }
  getColor() {
    return fi(_._wasm_pdf_annot_color(this.pointer, Ut()));
  }
  getInteriorColor() {
    return fi(_._wasm_pdf_annot_interior_color(this.pointer, Ut()));
  }
  setColor(n) {
    (si(n), _._wasm_pdf_set_annot_color(this.pointer, n.length, Ut(n)));
  }
  setInteriorColor(n) {
    (si(n),
      _._wasm_pdf_set_annot_interior_color(this.pointer, n.length, Ut(n)));
  }
  getBorderWidth() {
    return _._wasm_pdf_annot_border_width(this.pointer);
  }
  setBorderWidth(n) {
    return (
      P(n, "number"),
      _._wasm_pdf_set_annot_border_width(this.pointer, n)
    );
  }
  getBorderStyle() {
    return (
      o.BORDER_STYLE[_._wasm_pdf_annot_border_style(this.pointer)] || "Solid"
    );
  }
  setBorderStyle(n) {
    let r = ct(n, o.BORDER_STYLE);
    return _._wasm_pdf_set_annot_border_style(this.pointer, r);
  }
  getBorderEffect() {
    return (
      o.BORDER_EFFECT[_._wasm_pdf_annot_border_effect(this.pointer)] || "None"
    );
  }
  setBorderEffect(n) {
    let r = ct(n, o.BORDER_EFFECT);
    return _._wasm_pdf_set_annot_border_effect(this.pointer, r);
  }
  getBorderEffectIntensity() {
    return _._wasm_pdf_annot_border_effect_intensity(this.pointer);
  }
  setBorderEffectIntensity(n) {
    return (
      P(n, "number"),
      _._wasm_pdf_set_annot_border_effect_intensity(this.pointer, n)
    );
  }
  getBorderDashCount() {
    return _._wasm_pdf_annot_border_dash_count(this.pointer);
  }
  getBorderDashItem(n) {
    return _._wasm_pdf_annot_border_dash_item(this.pointer, n);
  }
  clearBorderDash() {
    _._wasm_pdf_clear_annot_border_dash(this.pointer);
  }
  addBorderDashItem(n) {
    return (
      P(n, "number"),
      _._wasm_pdf_add_annot_border_dash_item(this.pointer, n)
    );
  }
  getBorderDashPattern() {
    let n = this.getBorderDashCount(),
      r = new Array(n);
    for (let e = 0; e < n; ++e) r[e] = this.getBorderDashItem(e);
    return r;
  }
  setBorderDashPattern(n) {
    this.clearBorderDash();
    for (let r of n) this.addBorderDashItem(r);
  }
  getIntent() {
    return o.INTENT[_._wasm_pdf_annot_intent(this.pointer)] || null;
  }
  setIntent(n) {
    let r = ct(n, o.INTENT);
    return _._wasm_pdf_set_annot_intent(this.pointer, r);
  }
  setDefaultAppearance(n, r, e) {
    (P(n, "string"),
      P(r, "number"),
      si(e),
      _._wasm_pdf_set_annot_default_appearance(
        this.pointer,
        K(n),
        r,
        e.length,
        Ut(e),
      ));
  }
  getDefaultAppearance() {
    let n = _e(_._wasm_pdf_annot_default_appearance_font(this.pointer)),
      r = _._wasm_pdf_annot_default_appearance_size(this.pointer),
      e = fi(_._wasm_pdf_annot_default_appearance_color(this.pointer, Ut()));
    return { font: n, size: r, color: e };
  }
  getFileSpec() {
    return this._doc._fromPDFObjectKeep(
      _._wasm_pdf_annot_filespec(this.pointer),
    );
  }
  setFileSpec(n) {
    return _._wasm_pdf_set_annot_filespec(this.pointer, this._doc._PDFOBJ(n));
  }
  getQuadPoints() {
    let n = _._wasm_pdf_annot_quad_point_count(this.pointer),
      r = [];
    for (let e = 0; e < n; ++e)
      r.push(Hr(_._wasm_pdf_annot_quad_point(this.pointer, e)));
    return r;
  }
  clearQuadPoints() {
    _._wasm_pdf_clear_annot_quad_points(this.pointer);
  }
  addQuadPoint(n) {
    (Lc(n), _._wasm_pdf_add_annot_quad_point(this.pointer, Mc(n)));
  }
  setQuadPoints(n) {
    this.clearQuadPoints();
    for (let r of n) this.addQuadPoint(r);
  }
  getVertices() {
    let n = _._wasm_pdf_annot_vertex_count(this.pointer),
      r = new Array(n);
    for (let e = 0; e < n; ++e)
      r[e] = Ht(_._wasm_pdf_annot_vertex(this.pointer, e));
    return r;
  }
  clearVertices() {
    _._wasm_pdf_clear_annot_vertices(this.pointer);
  }
  addVertex(n) {
    (To(n), _._wasm_pdf_add_annot_vertex(this.pointer, Tn(n)));
  }
  setVertices(n) {
    this.clearVertices();
    for (let r of n) this.addVertex(r);
  }
  getInkList() {
    let n = _._wasm_pdf_annot_ink_list_count(this.pointer),
      r = [];
    for (let e = 0; e < n; ++e) {
      let f = _._wasm_pdf_annot_ink_list_stroke_count(this.pointer, e),
        p = new Array(f);
      for (let d = 0; d < f; ++d)
        p[d] = Ht(_._wasm_pdf_annot_ink_list_stroke_vertex(this.pointer, e, d));
      r.push(p);
    }
    return r;
  }
  clearInkList() {
    _._wasm_pdf_clear_annot_ink_list(this.pointer);
  }
  addInkListStroke() {
    _._wasm_pdf_add_annot_ink_list_stroke(this.pointer);
  }
  addInkListStrokeVertex(n) {
    (To(n), _._wasm_pdf_add_annot_ink_list_stroke_vertex(this.pointer, Tn(n)));
  }
  setInkList(n) {
    this.clearInkList();
    for (let r of n) {
      this.addInkListStroke();
      for (let e of r) this.addInkListStrokeVertex(e);
    }
  }
  getRichContents() {
    return _e(_._wasm_pdf_annot_rich_contents(this.pointer));
  }
  setRichContents(n, r) {
    (P(n, "string"),
      P(r, "string"),
      _._wasm_pdf_set_annot_rich_contents(this.pointer, K(n), Vr(r)));
  }
  getRichDefaults() {
    return _e(_._wasm_pdf_annot_rich_defaults(this.pointer));
  }
  setRichDefaults(n) {
    (P(n, "string"), _._wasm_pdf_set_annot_rich_defaults(this.pointer, K(n)));
  }
  setStampImage(n) {
    _._wasm_pdf_set_annot_stamp_image(this.pointer, n.pointer);
  }
  setAppearanceFromDisplayList(n, r, e, f) {
    (oe(e),
      P(f, In),
      _._wasm_pdf_set_annot_appearance_from_display_list(
        this.pointer,
        Wr(n),
        Eo(r),
        fe(e),
        f.pointer,
      ));
  }
  setAppearance(n, r, e, f, p, d) {
    (oe(e),
      Ye(f),
      _._wasm_pdf_set_annot_appearance(
        this.pointer,
        Wr(n),
        Eo(r),
        fe(e),
        bt(f),
        this._doc._PDFOBJ(p),
        Wt(d),
      ));
  }
  applyRedaction(n = 1, r = 2, e = 1, f = 0) {
    _._wasm_pdf_apply_redaction(this.pointer, n, r, e, f);
  }
};
Ae._drop = _._wasm_pdf_drop_annot;
Ae.ANNOT_TYPES = [
  "Text",
  "Link",
  "FreeText",
  "Line",
  "Square",
  "Circle",
  "Polygon",
  "PolyLine",
  "Highlight",
  "Underline",
  "Squiggly",
  "StrikeOut",
  "Redact",
  "Stamp",
  "Caret",
  "Ink",
  "Popup",
  "FileAttachment",
  "Sound",
  "Movie",
  "RichMedia",
  "Widget",
  "Screen",
  "PrinterMark",
  "TrapNet",
  "Watermark",
  "3D",
  "Projection",
];
Ae.LINE_ENDING = [
  "None",
  "Square",
  "Circle",
  "Diamond",
  "OpenArrow",
  "ClosedArrow",
  "Butt",
  "ROpenArrow",
  "RClosedArrow",
  "Slash",
];
Ae.BORDER_STYLE = ["Solid", "Dashed", "Beveled", "Inset", "Underline"];
Ae.BORDER_EFFECT = ["None", "Cloudy"];
Ae.INTENT = [
  null,
  "FreeTextCallout",
  "FreeTextTypeWriter",
  "LineArrow",
  "LineDimension",
  "PloyLine",
  "PolygonCloud",
  "PolygonDimension",
  "StampImage",
  "StampSnapshot",
];
Ae.IS_INVISIBLE = 1;
Ae.IS_HIDDEN = 2;
Ae.IS_PRINT = 4;
Ae.IS_NO_ZOOM = 8;
Ae.IS_NO_ROTATE = 16;
Ae.IS_NO_VIEW = 32;
Ae.IS_READ_ONLY = 64;
Ae.IS_LOCKED = 128;
Ae.IS_TOGGLE_NO_VIEW = 256;
Ae.IS_LOCKED_CONTENTS = 512;
var Pe = class o extends Ae {
  getFieldType() {
    return (
      o.WIDGET_TYPES[_._wasm_pdf_annot_field_type(this.pointer)] || "button"
    );
  }
  isButton() {
    let n = this.getFieldType();
    return n === "button" || n === "checkbox" || n === "radiobutton";
  }
  isPushButton() {
    return this.getFieldType() === "button";
  }
  isCheckbox() {
    return this.getFieldType() === "checkbox";
  }
  isRadioButton() {
    return this.getFieldType() === "radiobutton";
  }
  isText() {
    return this.getFieldType() === "text";
  }
  isChoice() {
    let n = this.getFieldType();
    return n === "combobox" || n === "listbox";
  }
  isListBox() {
    return this.getFieldType() === "listbox";
  }
  isComboBox() {
    return this.getFieldType() === "combobox";
  }
  getFieldFlags() {
    return _._wasm_pdf_annot_field_flags(this.pointer);
  }
  isMultiline() {
    return (this.getFieldFlags() & o.TX_FIELD_IS_MULTILINE) !== 0;
  }
  isPassword() {
    return (this.getFieldFlags() & o.TX_FIELD_IS_PASSWORD) !== 0;
  }
  isComb() {
    return (this.getFieldFlags() & o.TX_FIELD_IS_COMB) !== 0;
  }
  isReadOnly() {
    return (this.getFieldFlags() & o.FIELD_IS_READ_ONLY) !== 0;
  }
  getLabel() {
    return _e(_._wasm_pdf_annot_field_label(this.pointer));
  }
  getName() {
    return Vn(_._wasm_pdf_load_field_name(this.pointer));
  }
  setName() {
    throw new Error("widget field name is read-only");
  }
  getValue() {
    return _e(_._wasm_pdf_annot_field_value(this.pointer));
  }
  setTextValue(n) {
    return _._wasm_pdf_set_annot_text_field_value(this.pointer, K(n));
  }
  getMaxLen() {
    return _._wasm_pdf_annot_text_widget_max_len(this.pointer);
  }
  setChoiceValue(n) {
    return _._wasm_pdf_set_annot_choice_field_value(this.pointer, K(n));
  }
  getOptions(n = !1) {
    let r = [],
      e = _._wasm_pdf_annot_choice_field_option_count(this.pointer);
    for (let f = 0; f < e; ++f)
      r.push(_e(_._wasm_pdf_annot_choice_field_option(this.pointer, n, f)));
    return r;
  }
  toggle() {
    return _._wasm_pdf_toggle_widget(this.pointer);
  }
};
Pe.WIDGET_TYPES = [
  "widget",
  "button",
  "checkbox",
  "combobox",
  "listbox",
  "radiobutton",
  "signature",
  "text",
];
Pe.FIELD_IS_READ_ONLY = 1;
Pe.FIELD_IS_REQUIRED = 2;
Pe.FIELD_IS_NO_EXPORT = 4;
Pe.TX_FIELD_IS_MULTILINE = 4096;
Pe.TX_FIELD_IS_PASSWORD = 8192;
Pe.TX_FIELD_IS_FILE_SELECT = 1 << 20;
Pe.TX_FIELD_IS_DO_NOT_SPELL_CHECK = 1 << 22;
Pe.TX_FIELD_IS_DO_NOT_SCROLL = 1 << 23;
Pe.TX_FIELD_IS_COMB = 1 << 24;
Pe.TX_FIELD_IS_RICH_TEXT = 1 << 25;
Pe.BTN_FIELD_IS_NO_TOGGLE_TO_OFF = 16384;
Pe.BTN_FIELD_IS_RADIO = 32768;
Pe.BTN_FIELD_IS_PUSHBUTTON = 65536;
Pe.BTN_FIELD_IS_RADIOS_IN_UNISON = 1 << 25;
Pe.CH_FIELD_IS_COMBO = 1 << 17;
Pe.CH_FIELD_IS_EDIT = 1 << 18;
Pe.CH_FIELD_IS_SORT = 1 << 19;
Pe.CH_FIELD_IS_MULTI_SELECT = 1 << 21;
Pe.CH_FIELD_IS_DO_NOT_SPELL_CHECK = 1 << 22;
Pe.CH_FIELD_IS_COMMIT_ON_SEL_CHANGE = 1 << 25;
var yu = 0,
  zr = new Map();
globalThis.$libmupdf_stm_close = function (o) {
  let n = zr.get(o);
  if (n) {
    (n.close(), zr.delete(o));
    return;
  }
  throw new Error("invalid file handle");
};
globalThis.$libmupdf_stm_seek = function (o, n, r, e) {
  let f = zr.get(o);
  if (f) {
    if (e === 0) return r;
    if (e === 1) return n + r;
    if (e === 2) {
      let p = f.fileSize();
      return p < 0 ? -1 : p + r;
    }
    throw new Error("invalid whence argument");
  }
  throw new Error("invalid file handle");
};
globalThis.$libmupdf_stm_read = function (o, n, r, e) {
  let f = zr.get(o);
  if (f) return f.read(_.HEAPU8, r, e, n);
  throw new Error("invalid file handle");
};
var gr = class extends Fe {
  constructor(n) {
    let r = yu++;
    (zr.set(r, n), super(_._wasm_new_stream(r)));
  }
};
gr._drop = _._wasm_drop_stream;
var pi;
globalThis.$libmupdf_load_font_file = function (o, n, r, e) {
  if (pi) {
    var f = pi(_e(o), _e(n), r, e);
    if (f) return (P(f, ve), f.pointer);
  }
  return 0;
};
var wu = 0,
  Ee = new Map(),
  Du = 0,
  hr = new Map(),
  xu = 0,
  Ur = new Map();
globalThis.$libmupdf_path_walk = {
  moveto(o, n, r) {
    hr.get(o)?.moveTo?.(n, r);
  },
  lineto(o, n, r) {
    hr.get(o)?.lineTo?.(n, r);
  },
  curveto(o, n, r, e, f, p, d) {
    hr.get(o)?.curveTo?.(n, r, e, f, p, d);
  },
  closepath(o) {
    hr.get(o)?.closePath?.();
  },
};
var lr = null;
globalThis.$libmupdf_text_walk = {
  begin_span(o, n, r, e, f, p, d) {
    (n !== lr?.pointer && (lr = new ve(n)),
      Ur.get(o)?.beginSpan?.(lr, Xe(r), e, f, p, _e(d)));
  },
  end_span(o) {
    Ur.get(o)?.endSpan?.();
  },
  show_glyph(o, n, r, e, f, p, d) {
    (n !== lr?.pointer && (lr = new ve(n)),
      Ur.get(o)?.showGlyph?.(lr, Xe(r), e, f, p, d));
  },
};
globalThis.$libmupdf_device = {
  drop_device(o) {
    (Ee.get(o)?.drop?.(), Ee.delete(o));
  },
  close_device(o) {
    Ee.get(o)?.close?.();
  },
  fill_path(o, n, r, e, f, p, d, l) {
    Ee.get(o)?.fillPath?.(
      new vt(_._wasm_keep_path(n)),
      !!r,
      Xe(e),
      new Q(_._wasm_keep_colorspace(f)),
      ur(p, d),
      l,
    );
  },
  clip_path(o, n, r, e) {
    Ee.get(o)?.clipPath?.(new vt(_._wasm_keep_path(n)), !!r, Xe(e));
  },
  stroke_path(o, n, r, e, f, p, d, l) {
    Ee.get(o)?.strokePath?.(
      new vt(_._wasm_keep_path(n)),
      new rt(_._wasm_keep_stroke_state(r)),
      Xe(e),
      new Q(_._wasm_keep_colorspace(f)),
      ur(p, d),
      l,
    );
  },
  clip_stroke_path(o, n, r, e) {
    Ee.get(o)?.clipStrokePath?.(
      new vt(_._wasm_keep_path(n)),
      new rt(_._wasm_keep_stroke_state(r)),
      Xe(e),
    );
  },
  fill_text(o, n, r, e, f, p, d) {
    Ee.get(o)?.fillText?.(
      new lt(_._wasm_keep_text(n)),
      Xe(r),
      new Q(_._wasm_keep_colorspace(e)),
      ur(f, p),
      d,
    );
  },
  stroke_text(o, n, r, e, f, p, d, l) {
    Ee.get(o)?.strokeText?.(
      new lt(_._wasm_keep_text(n)),
      new rt(_._wasm_keep_stroke_state(r)),
      Xe(e),
      new Q(_._wasm_keep_colorspace(f)),
      ur(p, d),
      l,
    );
  },
  clip_text(o, n, r) {
    Ee.get(o)?.clipText?.(new lt(_._wasm_keep_text(n)), Xe(r));
  },
  clip_stroke_text(o, n, r, e) {
    Ee.get(o)?.clipStrokeText?.(
      new lt(_._wasm_keep_text(n)),
      new rt(_._wasm_keep_stroke_state(r)),
      Xe(e),
    );
  },
  ignore_text(o, n, r) {
    Ee.get(o)?.ignoreText?.(new lt(_._wasm_keep_text(n)), Xe(r));
  },
  fill_shade(o, n, r, e) {
    Ee.get(o)?.fillShade?.(new qn(n), Xe(r), e);
  },
  fill_image(o, n, r, e) {
    Ee.get(o)?.fillImage?.(new it(n), Xe(r), e);
  },
  fill_image_mask(o, n, r, e, f, p, d) {
    Ee.get(o)?.fillImageMask?.(
      new it(n),
      Xe(r),
      new Q(_._wasm_keep_colorspace(e)),
      ur(f, p),
      d,
    );
  },
  clip_image_mask(o, n, r) {
    Ee.get(o)?.clipImageMask?.(new it(n), Xe(r));
  },
  pop_clip(o) {
    Ee.get(o)?.popClip?.();
  },
  begin_mask(o, n, r, e, f, p) {
    Ee.get(o)?.beginMask?.(
      ht(n),
      !!r,
      new Q(_._wasm_keep_colorspace(e)),
      ur(f, p),
    );
  },
  begin_group(o, n, r, e, f, p, d) {
    Ee.get(o)?.beginGroup?.(
      ht(n),
      new Q(_._wasm_keep_colorspace(r)),
      !!e,
      !!f,
      ie.BLEND_MODES[p],
      d,
    );
  },
  begin_tile(o, n, r, e, f, p, d, l) {
    return Ee.get(o)?.beginTile?.(ht(n), ht(r), e, f, Xe(p), d, l) || 0;
  },
  begin_layer(o, n) {
    Ee.get(o)?.beginLayer?.(_e(n));
  },
  end_mask(o) {
    Ee.get(o)?.endMask?.();
  },
  end_group(o) {
    Ee.get(o)?.endGroup?.();
  },
  end_tile(o) {
    Ee.get(o)?.endTile?.();
  },
  end_layer(o) {
    Ee.get(o)?.endLayer?.();
  },
};
var Tu = {
  Matrix: dt,
  Rect: Nn,
  enableICC: Sc,
  disableICC: Oc,
  setUserCSS: kc,
  installLoadFontFunction: Rc,
  setLog: Ac,
  Buffer: yt,
  ColorSpace: Q,
  Font: ve,
  Image: it,
  StrokeState: rt,
  Path: vt,
  Text: lt,
  DisplayList: In,
  Pixmap: $t,
  Shade: qn,
  StructuredText: tn,
  Device: ie,
  DrawDevice: Po,
  DisplayListDevice: So,
  DocumentWriter: $r,
  Document: ge,
  OutlineIterator: nn,
  Link: pn,
  Page: mt,
  PDFDocument: ot,
  PDFPage: at,
  PDFObject: ze,
  PDFGraftMap: mr,
  PDFAnnotation: Ae,
  PDFWidget: Pe,
  Stream: gr,
  memento: Pc,
};
var di = {
    Helv: [
      "Helvetica",
      "Helvetica-Bold",
      "Helvetica-Oblique",
      "Helvetica-BoldOblique",
    ],
    TiRo: ["Times-Roman", "Times-Bold", "Times-Italic", "Times-BoldItalic"],
    Cour: ["Courier", "Courier-Bold", "Courier-Oblique", "Courier-BoldOblique"],
  },
  Iu = {
    8364: 128,
    8216: 145,
    8217: 146,
    8220: 147,
    8221: 148,
    8226: 149,
    8211: 150,
    8212: 151,
    8230: 133,
    8482: 153,
  },
  li = (o) => {
    let n = o.codePointAt(0);
    return n < 256 ? n : (Iu[n] ?? 63);
  },
  Bc = (o) => [...o].map((n) => li(n).toString(16).padStart(2, "0")).join("");
function Cc(o, n) {
  let r = (o || "").replace(/^[A-Z]{6}\+/, "").toLowerCase();
  if (
    /mono|courier|consolas|menlo|monaco|lucida console|typewriter|\bcode\b/.test(
      r,
    )
  )
    return "Cour";
  if (
    /sans|arial|helvet|calibri|verdana|segoe|roboto|tahoma|trebuchet|lato|montserrat|poppins|inter\b|aptos|gill|myriad|futura|franklin|open ?sans|avenir|proxima|nunito|ubuntu/.test(
      r,
    )
  )
    return "Helv";
  if (
    /times|georgia|garamond|cambria|palatino|minion|charter|baskerville|didot|bookman|century|serif|alegreya|merriweather|playfair|lora|libre|roman|constantia|caslon/.test(
      r,
    )
  )
    return "TiRo";
  try {
    if (n && n.isMono()) return "Cour";
    if (n && n.isSerif()) return "TiRo";
  } catch {}
  return "Helv";
}
// ---- extra fonts (bundled, downloaded or the user's own): name -> TrueType/OpenType bytes
var FR = new Map(),
  mkF = (o, f) => (FR.has(f) ? new o.Font(f, FR.get(f)) : new o.Font(f)),
  fm = (name, fb, noFetch) => (name && window.__fontMatch && window.__fontMatch(name, noFetch)) || fb;
window.__regFont = (key, bytes) => {
  const sfx = ["", "-Bold", "-Italic", "-BoldItalic"], base = key.replace(/[^A-Za-z0-9@]/g, ""),
    src = [0, 1, 2, 3].map((i) => (bytes[i] ? i : i === 3 ? (bytes[1] ? 1 : bytes[2] ? 2 : 0) : 0)),
    names = src.map((i) => base + sfx[i]);
  for (let i = 0; i < 4; i++) bytes[i] && (FR.set(base + sfx[i], bytes[i]), Nc.delete(base + sfx[i]));
  di[key] = names;
  return names;
};
window.__hasFont = (key) => !!di[key];
var ui = new Map(),
  Nc = new Map(),
  Gc = () => {
    ui.clear();
  };
function vu(o, n, r) {
  let e = new o.PDFDocument(),
    f = e.addSimpleFont(n, "Latin"),
    p = 40,
    d = 16,
    l = Math.ceil(r.length / d),
    g = e.newDictionary();
  g.put("F", f);
  let w = e.newDictionary();
  w.put("Font", g);
  let D = `0 g
`;
  (r.forEach((H, F) => {
    D += `BT /F 24 Tf ${(F % d) * p + 6} ${(l - 1 - Math.floor(F / d)) * p + 10} Td <${li(H).toString(16).padStart(2, "0")}> Tj ET
`;
  }),
    e.insertPage(-1, e.addPage([0, 0, d * p, l * p], 0, w, D)));
  let I = e
      .loadPage(0)
      .toPixmap(o.Matrix.identity, o.ColorSpace.DeviceGray, !1, !0),
    E = I.getWidth(),
    N = I.getHeight(),
    L = I.getPixels(),
    R = {};
  return (
    r.forEach((H, F) => {
      let V = (F % d) * p,
        W = Math.floor(F / d) * p,
        O = 0;
      for (let A = W; A < W + p && A < N; A++)
        for (let C = V; C < V + p && C < E; C++) L[A * E + C] < 200 && O++;
      R[H] = O;
    }),
    R
  );
}
function Eu(o, n, r) {
  let e = n.getName(),
    f = ui.get(e);
  f || ui.set(e, (f = new Map()));
  let p = [];
  for (let l of r)
    f.has(l) ||
      ((li(l) === 63 && l !== "?") || n.encodeCharacter(l.codePointAt(0)) <= 0
        ? f.set(l, !1)
        : l === " "
          ? f.set(l, !0)
          : p.push(l));
  if (p.length) {
    let l = {};
    try {
      l = vu(o, n, p);
    } catch {}
    for (let g of p) f.set(g, (l[g] || 0) > 0);
  }
  let d = {};
  for (let l of r) d[l] = f.get(l);
  return d;
}
var hi = (o, n, r, e) => {
    let f = di[n || "Helv"][(r ? 1 : 0) + (e ? 2 : 0)],
      p = Nc.get(f);
    return (p || Nc.set(f, (p = mkF(o, f))), p);
  },
  Hc = (o, n, r) => {
    if (!n) return !1;
    try {
      let e = [...new Set([...r.replace(/\n/g, "")])];
      if (!e.length) return !0;
      let f = Eu(o, n, e);
      return e.every((p) => f[p]) && n.encodeCharacter(32) > 0;
    } catch {
      return !1;
    }
  };
function Uc(o, n, r, e, f, p, d) {
  if (!isWA(n)) return uniSegs(o, n.replace(/\n/g, ""), { fo: d, fam: r, bold: e, it: f }).reduce((s, g) => s + segW(g), 0) * p;
  let l = Hc(o, d, n) ? d : hi(o, r, e, f),
    g = 0;
  for (let w of n)
    g += l.advanceGlyph(Math.max(0, l.encodeCharacter(w.codePointAt(0))));
  return g * p;
}
var Fc = new WeakMap();
function br(o, n, r, e) {
  if (!e.__one && (e.txt.indexOf("\n") >= 0 || (e.align && e.align !== "left"))) {
    const lines = e.txt.split("\n"), lead = e.lead || e.size * 1.2,
      lw = (t, rr) => (rr ? rr.reduce((s, u) => s + Uc(o, u.txt, u.fam, u.bold, u.it, u.size, u.fo), 0) : Uc(o, t, e.fam, e.bold, e.it, e.size, e.fo));
    let off = 0, fell = !1;
    const parts = lines.map((t) => { const rr = e.runs ? sliceRuns(e.runs, off, off + t.length) : null; off += t.length + 1; return { t, rr, w: lw(t, rr) }; }),
      box = e.boxW || Math.max(...parts.map((p) => p.w));
    parts.forEach((p, i) => {
      const dx = e.align === "center" ? (box - p.w) / 2 : e.align === "right" ? box - p.w : 0,
        sub = { ...e, txt: p.t, runs: p.rr, ox: e.ox + dx, oy: e.oy + i * lead, __one: !0 };
      p.t.length && (br(o, n, r, sub), sub.fell && (fell = !0));
    });
    e.fell = fell;
    return;
  }
  if (e.runs) {
    let x = e.ox,
      fell = !1;
    for (const u of e.runs) {
      const sub = { ...e, ...u, runs: null, ox: x };
      (br(o, n, r, sub), sub.fell && (fell = !0), (x += Uc(o, u.txt, u.fam, u.bold, u.it, u.size, u.fo)));
    }
    e.fell = fell;
    return;
  }
  if (!isWA(e.txt)) return brUni(o, n, r, e);
  let f = r.getObject(),
    p = f.getInheritable("Resources");
  (!p || p.isNull()) && ((p = n.newDictionary()), f.put("Resources", p));
  let d = p.get("Font");
  (!d || d.isNull()) && ((d = n.newDictionary()), p.put("Font", d));
  let l,
    g,
    w = !1;
  if (e.fo && Hc(o, e.fo, e.txt))
    try {
      let W = e.fo.getName();
      l = "FCo" + W.replace(/[^A-Za-z0-9]/g, "");
      let O = d.get(l);
      if (!O || O.isNull()) {
        let A = Fc.get(n);
        (A || Fc.set(n, (A = new Map())),
          A.has(W) || A.set(W, n.addSimpleFont(e.fo, "Latin")),
          d.put(l, A.get(W)));
      }
      ((g = e.fo), (w = !0));
    } catch {
      w = !1;
    }
  if (!w) {
    let W = (e.bold ? 1 : 0) + (e.it ? 2 : 0),
      O = di[e.fam] ? e.fam : "Helv";
    l = "FCl" + O.replace(/[^A-Za-z0-9]/g, "") + W;
    let A = d.get(l);
    if (!A || A.isNull()) {
      let C = Fc.get(n);
      (C || Fc.set(n, (C = new Map())), C.has("std:" + di[O][W]) || C.set("std:" + di[O][W], n.addSimpleFont(hi(o, O, e.bold, e.it), "Latin")), d.put(l, C.get("std:" + di[O][W])));
    }
    (
      (g = hi(o, O, e.bold, e.it)));
  }
  e.fell = !!e.fo && !w;
  let D = o.Matrix.invert(r.getTransform()),
    I = e.col.map((W) => Math.max(0, Math.min(1, W)).toFixed(3)).join(" "),
    E = (W) => {
      let O = 0;
      for (let A of W)
        O += g.advanceGlyph(Math.max(0, g.encodeCharacter(A.codePointAt(0))));
      return O * e.size;
    },
    N = `q ${I} rg
`;
  if (e.alpha != null) {
    let W = p.get("ExtGState");
    (!W || W.isNull()) && ((W = n.newDictionary()), p.put("ExtGState", W));
    let O = "GSa" + Math.round(e.alpha * 100),
      A = n.newDictionary();
    (A.put("ca", e.alpha),
      A.put("CA", e.alpha),
      W.put(O, A),
      (N += `/${O} gs
`));
  }
  let L = ((e.rot || 0) * Math.PI) / 180,
    R = Math.cos(L),
    H = Math.sin(L);
  (e.txt
    .split(
      `
`,
    )
    .forEach((W, O) => {
      let A = O * (e.lead || e.size * 1.2),
        C = o.Matrix.concat([R, -H, -H, -R, e.ox + A * H, e.oy + A * R], D),
        ae = C.map((v) => +v.toFixed(4)).join(" ");
      ((N += `BT /${l} ${e.size} Tf ${ae} Tm <${Bc(W)}> Tj ET
`),
        e.ul &&
          W.trim() &&
          (N += `q ${ae} cm 0 ${(-0.14 * e.size).toFixed(3)} ${E(W).toFixed(3)} ${(0.06 * e.size).toFixed(3)} re f Q
`));
    }),
    (N += `Q
`));
  let F = n.addStream(N, n.newDictionary()),
    V = f.get("Contents");
  if (V && V.isArray()) V.push(F);
  else {
    let W = n.newArray();
    (V && !V.isNull() && W.push(V), W.push(F), f.put("Contents", W));
  }
}
// ---- text outside Windows-1252 (Greek, Cyrillic, Central European, symbols, Chinese/Japanese/Korean):
// drawn with Unicode (CID) fonts: the PDF's own font if it has the letters, then the chosen font,
// then the built-in Nimbus fonts, then Droid Sans Fallback for CJK. Saved files keep only the letters used.
var isWA = (t) => { for (const c of t) if (c !== "?" && c !== "\n" && li(c) === 63) return !1; return !0; },
  UFB = null,
  segW = (g) => { let w = 0; for (const c of g.s) w += g.f.advanceGlyph(Math.max(0, g.f.encodeCharacter(c.codePointAt(0)))); return w; };
function uniChain(o, e) {
  // (the PDF's own font object isn't used here: for simple-encoded fonts its character map isn't Unicode)
  const ch = [];
  const O = di[e.fam] ? e.fam : "Helv", main = hi(o, O, e.bold, e.it);
  ch.push(main);
  let base = "Helv";
  try { base = main.isMono() ? "Cour" : main.isSerif() || O === "TiRo" ? "TiRo" : "Helv"; } catch {}
  ch.push(hi(o, base, e.bold, e.it));
  UFB || (UFB = new o.Font("zh-Hans"));
  ch.push(UFB);
  return ch;
}
function uniSegs(o, t, e) {
  const ch = uniChain(o, e), segs = [], has = (f, cp) => { try { return f.encodeCharacter(cp) > 0; } catch { return !1; } };
  for (const c of t) {
    const cp = c.codePointAt(0), L = segs[segs.length - 1];
    let f = (c === " " || /[\p{P}\p{N}]/u.test(c)) && L && has(L.f, cp) ? L.f : null;
    if (!f) for (const x of ch) if (has(x, cp)) { f = x; break; }
    f || ((f = ch[ch.length - 2]), /\S/.test(c) && (uniMiss = !0));
    L && L.f === f ? (L.s += c) : segs.push({ f, s: c });
  }
  return segs;
}
var uniMiss = !1;
function brUni(o, n, r, e) {
  uniMiss = !1;
  setTimeout(() => { uniMiss && (q(h("#st").textContent + " Some characters (for example Arabic, Hebrew, Hindi, Thai or emoji) can't be drawn yet and show as empty boxes."), (uniMiss = !1)); }, 0);
  let f = r.getObject(), p = f.getInheritable("Resources");
  (!p || p.isNull()) && ((p = n.newDictionary()), f.put("Resources", p));
  let d = p.get("Font");
  (!d || d.isNull()) && ((d = n.newDictionary()), p.put("Font", d));
  let C = Fc.get(n);
  C || Fc.set(n, (C = new Map()));
  const res = (font) => {
    const nm = font.getName(), k = "FU" + nm.replace(/[^A-Za-z0-9]/g, "").slice(0, 40);
    C.has("cid:" + nm) || C.set("cid:" + nm, n.addFont(font));
    const cur = d.get(k);
    (!cur || cur.isNull()) && d.put(k, C.get("cid:" + nm));
    font === UFB && (window.__bigFont = !0);
    return k;
  };
  const D = o.Matrix.invert(r.getTransform()), col = e.col.map((W) => Math.max(0, Math.min(1, W)).toFixed(3)).join(" ");
  let N = `q ${col} rg\n`;
  if (e.alpha != null) {
    let W = p.get("ExtGState");
    (!W || W.isNull()) && ((W = n.newDictionary()), p.put("ExtGState", W));
    const O = "GSa" + Math.round(e.alpha * 100), A = n.newDictionary();
    (A.put("ca", e.alpha), A.put("CA", e.alpha), W.put(O, A), (N += `/${O} gs\n`));
  }
  const L = ((e.rot || 0) * Math.PI) / 180, R = Math.cos(L), H = Math.sin(L);
  let fell = !1;
  e.txt.split("\n").forEach((W, li2) => {
    const A = li2 * (e.lead || e.size * 1.2);
    let x = 0;
    for (const g of uniSegs(o, W, e)) {
      e.fo && (fell = !0);
      const k = res(g.f), M = o.Matrix.concat([R, -H, -H, -R, e.ox + A * H + x * R, e.oy + A * R - x * H], D),
        hex = [...g.s].map((c) => Math.max(0, g.f.encodeCharacter(c.codePointAt(0))).toString(16).padStart(4, "0")).join("");
      N += `BT /${k} ${e.size} Tf ${M.map((v) => +v.toFixed(4)).join(" ")} Tm <${hex}> Tj ET\n`;
      x += segW(g) * e.size;
    }
    if (e.ul && W.trim()) {
      const M = o.Matrix.concat([R, -H, -H, -R, e.ox + A * H, e.oy + A * R], D).map((v) => +v.toFixed(4)).join(" ");
      N += `q ${M} cm 0 ${(-0.14 * e.size).toFixed(3)} ${x.toFixed(3)} ${(0.06 * e.size).toFixed(3)} re f Q\n`;
    }
  });
  N += "Q\n";
  e.fell = fell;
  const F = n.addStream(N, n.newDictionary()), V = f.get("Contents");
  if (V && V.isArray()) V.push(F);
  else { const W = n.newArray(); (V && !V.isNull() && W.push(V), W.push(F), f.put("Contents", W)); }
}
function ko(o, n, r, e, f) {
  if (!e.length && !f.length) return;
  let p = r.getObject(),
    d = o.Matrix.invert(r.getTransform()),
    l = (E, N) =>
      [d[0] * E + d[2] * N + d[4], d[1] * E + d[3] * N + d[5]]
        .map((L) => +L.toFixed(3))
        .join(" "),
    g = (E) => E.map((N) => Math.max(0, Math.min(1, N)).toFixed(3)).join(" "),
    w = `q
`;
  for (let E of e)
    w += `${g(E.c)} rg ${l(E.x0, E.y0)} m ${l(E.x1, E.y0)} l ${l(E.x1, E.y1)} l ${l(E.x0, E.y1)} l h f
`;
  for (let E of f)
    w += `${(+E.w).toFixed(3)} w ${g(E.c)} RG ${l(E.x0, E.y0)} m ${l(E.x1, E.y1)} l S
`;
  w += `Q
`;
  let D = n.addStream(w, n.newDictionary()),
    I = p.get("Contents");
  if (I && I.isArray()) I.push(D);
  else {
    let E = n.newArray();
    (I && !I.isNull() && E.push(I), E.push(D), p.put("Contents", E));
  }
}
function Wc(o, n, r) {
  let e = o
      .split(
        `
`,
      )
      .map((p) => p.split("	"))
      .filter(
        (p) =>
          p.length >= 12 &&
          p[0] === "5" &&
          p[11].trim() &&
          parseFloat(p[10]) >= 35,
      ),
    f = new Map();
  for (let p of e) {
    let d = p[2] + "-" + p[3] + "-" + p[4],
      l = {
        t: p[11].trim(),
        x: r[0] + p[6] / n,
        y: r[1] + p[7] / n,
        w: p[8] / n,
        h: p[9] / n,
        c: parseFloat(p[10]),
      };
    (f.has(d) || f.set(d, []), f.get(d).push(l));
  }
  return [...f.values()].map((p) => p.sort((d, l) => d.x - l.x));
}
function $c(o, n, r, e) {
  let f = r.getObject(),
    p = f.getInheritable("Resources");
  (!p || p.isNull()) && ((p = n.newDictionary()), f.put("Resources", p));
  let d = p.get("Font");
  (!d || d.isNull()) && ((d = n.newDictionary()), p.put("Font", d));
  let l = "FOcr",
    g = d.get(l);
  (!g || g.isNull()) &&
    d.put(l, n.addSimpleFont(new o.Font("Helvetica"), "Latin"));
  let w = hi(o, "Helv", !1, !1),
    D = o.Matrix.invert(r.getTransform()),
    I = `q 3 Tr
`;
  for (let L of e) {
    let R = (O) => {
        let A = [...O].sort((C, ae) => C - ae);
        return A[A.length >> 1];
      },
      H = L.filter((O) => !/[gjpqy,;()]/.test(O.t)),
      F = R((H.length ? H : L).map((O) => O.y + O.h)),
      V = Math.min(...L.map((O) => O.y)),
      W = Math.max(4, Math.min(60, (F - V) / 0.74));
    for (let O of L) {
      let A =
          [...O.t].reduce(
            (v, $) =>
              v +
              w.advanceGlyph(Math.max(0, w.encodeCharacter($.codePointAt(0)))),
            0,
          ) * W,
        C = Math.max(30, Math.min(300, (O.w / Math.max(A, 0.01)) * 100)),
        ae = o.Matrix.concat([1, 0, 0, -1, O.x, F], D)
          .map((v) => +v.toFixed(4))
          .join(" ");
      if (isWA(O.t)) I += `BT /${l} ${W.toFixed(2)} Tf ${C.toFixed(1)} Tz ${ae} Tm <${Bc(O.t)}> Tj ET
`;
      else {
        const segs = uniSegs(o, O.t, { fam: "Helv" }), uf = segs[0].f, wid = segs.reduce((s2, g2) => s2 + segW(g2), 0) * W, Cz = Math.max(30, Math.min(300, (O.w / Math.max(wid, 0.01)) * 100));
        let C2 = Fc.get(n); C2 || Fc.set(n, (C2 = new Map()));
        let x0 = 0;
        for (const g2 of segs) {
          const nm = g2.f.getName(), k = "FU" + nm.replace(/[^A-Za-z0-9]/g, "").slice(0, 40);
          C2.has("cid:" + nm) || C2.set("cid:" + nm, n.addFont(g2.f));
          (d.get(k) && !d.get(k).isNull()) || d.put(k, C2.get("cid:" + nm));
          g2.f === UFB && (window.__bigFont = !0);
          const m2 = o.Matrix.concat([1, 0, 0, -1, O.x + x0, F], D).map((v) => +v.toFixed(4)).join(" ");
          I += `BT /${k} ${W.toFixed(2)} Tf ${Cz.toFixed(1)} Tz ${m2} Tm <${[...g2.s].map((c) => Math.max(0, g2.f.encodeCharacter(c.codePointAt(0))).toString(16).padStart(4, "0")).join("")}> Tj ET
`;
          x0 += segW(g2) * W * (Cz / 100);
        }
      }
    }
  }
  I += `Q
`;
  let E = n.addStream(I, n.newDictionary()),
    N = f.get("Contents");
  if (N && N.isArray()) N.push(E);
  else {
    let L = n.newArray();
    (N && !N.isNull() && L.push(N), L.push(E), f.put("Contents", L));
  }
  f.put("PdfEdOcr", !0);
}
var zc = `var TesseractCore=(()=>{var _scriptName=typeof document!="undefined"?document.currentScript?.src:undefined;return async function(moduleArg={}){var moduleRtn;var e=moduleArg,aa="object"==typeof window,ba="undefined"!=typeof WorkerGlobalScope,ca="object"==typeof process&&process.versions?.node&&"renderer"!=process.type,da="./this.program",ea=(a,b)=>{throw b;};"undefined"!=typeof __filename?_scriptName=__filename:ba&&(_scriptName=self.location.href);var fa="",ha,ia;
if(ca){var fs=require("fs");fa=__dirname+"/";ia=a=>{a=ja(a)?new URL(a):a;return fs.readFileSync(a)};ha=async a=>{a=ja(a)?new URL(a):a;return fs.readFileSync(a,void 0)};1<process.argv.length&&(da=process.argv[1].replace(/\\\\/g,"/"));process.argv.slice(2);ea=(a,b)=>{process.exitCode=a;throw b;}}else if(aa||ba){try{fa=(new URL(".",_scriptName)).href}catch{}ba&&(ia=a=>{var b=new XMLHttpRequest;b.open("GET",a,!1);b.responseType="arraybuffer";b.send(null);return new Uint8Array(b.response)});ha=async a=>
{if(ja(a))return new Promise((c,d)=>{var f=new XMLHttpRequest;f.open("GET",a,!0);f.responseType="arraybuffer";f.onload=()=>{200==f.status||0==f.status&&f.response?c(f.response):d(f.status)};f.onerror=d;f.send(null)});var b=await fetch(a,{credentials:"same-origin"});if(b.ok)return b.arrayBuffer();throw Error(b.status+" : "+b.url);}}var ka=console.log.bind(console),la=console.error.bind(console),ma,na=!1,ja=a=>a.startsWith("file://"),oa,pa,qa,g,l,ra,n,p,sa,ta,ua,va=!1;
function wa(){var a=qa.buffer;g=new Int8Array(a);ra=new Int16Array(a);l=new Uint8Array(a);new Uint16Array(a);n=new Int32Array(a);p=new Uint32Array(a);sa=new Float32Array(a);ta=new Float64Array(a);ua=new BigInt64Array(a);new BigUint64Array(a)}function r(a){e.onAbort?.(a);a="Aborted("+a+")";la(a);na=!0;a=new WebAssembly.RuntimeError(a+". Build with -sASSERTIONS for more info.");pa?.(a);throw a;}var xa;
async function ya(a){if(!ma)try{var b=await ha(a);return new Uint8Array(b)}catch{}if(a==xa&&ma)a=new Uint8Array(ma);else if(ia)a=ia(a);else throw"both async and sync fetching of the wasm failed";return a}async function za(a,b){try{var c=await ya(a);return await WebAssembly.instantiate(c,b)}catch(d){la(\`failed to asynchronously prepare wasm: \${d}\`),r(d)}}
async function Aa(a){var b=xa;if(!ma&&!ja(b)&&!ca)try{var c=fetch(b,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(c,a)}catch(d){la(\`wasm streaming compile failed: \${d}\`),la("falling back to ArrayBuffer instantiation")}return za(b,a)}class Ba{name="ExitStatus";constructor(a){this.message=\`Program terminated with exit(\${a})\`;this.status=a}}var Ca=a=>{for(;0<a.length;)a.shift()(e)},Da=[],Ea=[],Fa=()=>{var a=e.preRun.shift();Ea.push(a)};
function Ga(a,b="i8"){b.endsWith("*")&&(b="*");switch(b){case "i1":return g[a];case "i8":return g[a];case "i16":return ra[a>>1];case "i32":return n[a>>2];case "i64":return ua[a>>3];case "float":return sa[a>>2];case "double":return ta[a>>3];case "*":return p[a>>2];default:r(\`invalid type for getValue: \${b}\`)}}var Ha=!0;
function Ia(a,b,c="i8"){c.endsWith("*")&&(c="*");switch(c){case "i1":g[a]=b;break;case "i8":g[a]=b;break;case "i16":ra[a>>1]=b;break;case "i32":n[a>>2]=b;break;case "i64":ua[a>>3]=BigInt(b);break;case "float":sa[a>>2]=b;break;case "double":ta[a>>3]=b;break;case "*":p[a>>2]=b;break;default:r(\`invalid type for setValue: \${c}\`)}}
var Ja="undefined"!=typeof TextDecoder?new TextDecoder:void 0,v=(a,b=0)=>{var c=b;for(var d=c+void 0;a[c]&&!(c>=d);)++c;if(16<c-b&&a.buffer&&Ja)return Ja.decode(a.subarray(b,c));for(d="";b<c;){var f=a[b++];if(f&128){var h=a[b++]&63;if(192==(f&224))d+=String.fromCharCode((f&31)<<6|h);else{var k=a[b++]&63;f=224==(f&240)?(f&15)<<12|h<<6|k:(f&7)<<18|h<<12|k<<6|a[b++]&63;65536>f?d+=String.fromCharCode(f):(f-=65536,d+=String.fromCharCode(55296|f>>10,56320|f&1023))}}else d+=String.fromCharCode(f)}return d},
w=a=>a?v(l,a):"";class Ka{constructor(a){this.Df=a-24}hg(a,b){p[this.Df+16>>2]=0;p[this.Df+4>>2]=a;p[this.Df+8>>2]=b}}
var La=0,Ma=0,Qa=()=>{var a=n[+Pa>>2];Pa+=4;return a},Ra=(a,b)=>{for(var c=0,d=a.length-1;0<=d;d--){var f=a[d];"."===f?a.splice(d,1):".."===f?(a.splice(d,1),c++):c&&(a.splice(d,1),c--)}if(b)for(;c;c--)a.unshift("..");return a},Sa=a=>{var b="/"===a.charAt(0),c="/"===a.slice(-1);(a=Ra(a.split("/").filter(d=>!!d),!b).join("/"))||b||(a=".");a&&c&&(a+="/");return(b?"/":"")+a},Ta=a=>{var b=/^(\\/?|)([\\s\\S]*?)((?:\\.{1,2}|[^\\/]+?|)(\\.[^.\\/]*|))(?:[\\/]*)$/.exec(a).slice(1);a=b[0];b=b[1];if(!a&&!b)return".";
b&&=b.slice(0,-1);return a+b},Ua=a=>a&&a.match(/([^\\/]+|\\/)\\/*$/)[1],Va=(a,b)=>Sa(a+"/"+b),Wa=()=>{if(ca){var a=require("crypto");return b=>a.randomFillSync(b)}return b=>crypto.getRandomValues(b)},Ya=a=>{(Ya=Wa())(a)},Za=(...a)=>{for(var b="",c=!1,d=a.length-1;-1<=d&&!c;d--){c=0<=d?a[d]:x.cwd();if("string"!=typeof c)throw new TypeError("Arguments to path.resolve must be strings");if(!c)return"";b=c+"/"+b;c="/"===c.charAt(0)}b=Ra(b.split("/").filter(f=>!!f),!c).join("/");return(c?"/":"")+b||"."},$a=
(a,b)=>{function c(k){for(var m=0;m<k.length&&""===k[m];m++);for(var u=k.length-1;0<=u&&""===k[u];u--);return m>u?[]:k.slice(m,u-m+1)}a=Za(a).slice(1);b=Za(b).slice(1);a=c(a.split("/"));b=c(b.split("/"));for(var d=Math.min(a.length,b.length),f=d,h=0;h<d;h++)if(a[h]!==b[h]){f=h;break}d=[];for(h=f;h<a.length;h++)d.push("..");d=d.concat(b.slice(f));return d.join("/")},ab=[],bb=a=>{for(var b=0,c=0;c<a.length;++c){var d=a.charCodeAt(c);127>=d?b++:2047>=d?b+=2:55296<=d&&57343>=d?(b+=4,++c):b+=3}return b},
cb=(a,b,c,d)=>{if(!(0<d))return 0;var f=c;d=c+d-1;for(var h=0;h<a.length;++h){var k=a.codePointAt(h);if(127>=k){if(c>=d)break;b[c++]=k}else if(2047>=k){if(c+1>=d)break;b[c++]=192|k>>6;b[c++]=128|k&63}else if(65535>=k){if(c+2>=d)break;b[c++]=224|k>>12;b[c++]=128|k>>6&63;b[c++]=128|k&63}else{if(c+3>=d)break;b[c++]=240|k>>18;b[c++]=128|k>>12&63;b[c++]=128|k>>6&63;b[c++]=128|k&63;h++}}b[c]=0;return c-f},db=(a,b)=>{var c=Array(bb(a)+1);a=cb(a,c,0,c.length);b&&(c.length=a);return c},eb=[];
function fb(a,b){eb[a]={input:[],output:[],Xf:b};gb(a,hb)}
var hb={open(a){var b=eb[a.node.rdev];if(!b)throw new x.Ef(43);a.tty=b;a.seekable=!1},close(a){a.tty.Xf.fsync(a.tty)},fsync(a){a.tty.Xf.fsync(a.tty)},read(a,b,c,d){if(!a.tty||!a.tty.Xf.Fg)throw new x.Ef(60);for(var f=0,h=0;h<d;h++){try{var k=a.tty.Xf.Fg(a.tty)}catch(m){throw new x.Ef(29);}if(void 0===k&&0===f)throw new x.Ef(6);if(null===k||void 0===k)break;f++;b[c+h]=k}f&&(a.node.atime=Date.now());return f},write(a,b,c,d){if(!a.tty||!a.tty.Xf.wg)throw new x.Ef(60);try{for(var f=0;f<d;f++)a.tty.Xf.wg(a.tty,
b[c+f])}catch(h){throw new x.Ef(29);}d&&(a.node.mtime=a.node.ctime=Date.now());return f}},ib={Fg(){a:{if(!ab.length){var a=null;if(ca){var b=Buffer.alloc(256),c=0,d=process.stdin.fd;try{c=fs.readSync(d,b,0,256)}catch(f){if(f.toString().includes("EOF"))c=0;else throw f;}0<c&&(a=b.slice(0,c).toString("utf-8"))}else"undefined"!=typeof window&&"function"==typeof window.prompt&&(a=window.prompt("Input: "),null!==a&&(a+="\\n"));if(!a){a=null;break a}ab=db(a,!0)}a=ab.shift()}return a},wg(a,b){null===b||10===
b?(ka(v(a.output)),a.output=[]):0!=b&&a.output.push(b)},fsync(a){0<a.output?.length&&(ka(v(a.output)),a.output=[])},ph(){return{Ch:25856,Eh:5,Bh:191,Dh:35387,Ah:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},qh(){return 0},rh(){return[24,80]}},jb={wg(a,b){null===b||10===b?(la(v(a.output)),a.output=[]):0!=b&&a.output.push(b)},fsync(a){0<a.output?.length&&(la(v(a.output)),a.output=[])}},lb=a=>{a=65536*Math.ceil(a/65536);var b=kb(65536,a);b&&l.fill(0,b,b+a);return b},
y={Tf:null,Kf(){return y.createNode(null,"/",16895,0)},createNode(a,b,c,d){if(24576===(c&61440)||x.isFIFO(c))throw new x.Ef(63);y.Tf||(y.Tf={dir:{node:{Pf:y.Ff.Pf,Rf:y.Ff.Rf,lookup:y.Ff.lookup,Wf:y.Ff.Wf,rename:y.Ff.rename,unlink:y.Ff.unlink,rmdir:y.Ff.rmdir,readdir:y.Ff.readdir,symlink:y.Ff.symlink},stream:{Nf:y.Gf.Nf}},file:{node:{Pf:y.Ff.Pf,Rf:y.Ff.Rf},stream:{Nf:y.Gf.Nf,read:y.Gf.read,write:y.Gf.write,bg:y.Gf.bg,eg:y.Gf.eg}},link:{node:{Pf:y.Ff.Pf,Rf:y.Ff.Rf,readlink:y.Ff.readlink},stream:{}},
Bg:{node:{Pf:y.Ff.Pf,Rf:y.Ff.Rf},stream:x.Pg}});c=x.createNode(a,b,c,d);z(c.mode)?(c.Ff=y.Tf.dir.node,c.Gf=y.Tf.dir.stream,c.Hf={}):x.isFile(c.mode)?(c.Ff=y.Tf.file.node,c.Gf=y.Tf.file.stream,c.Mf=0,c.Hf=null):40960===(c.mode&61440)?(c.Ff=y.Tf.link.node,c.Gf=y.Tf.link.stream):8192===(c.mode&61440)&&(c.Ff=y.Tf.Bg.node,c.Gf=y.Tf.Bg.stream);c.atime=c.mtime=c.ctime=Date.now();a&&(a.Hf[b]=c,a.atime=a.mtime=a.ctime=c.atime);return c},Nh(a){return a.Hf?a.Hf.subarray?a.Hf.subarray(0,a.Mf):new Uint8Array(a.Hf):
new Uint8Array(0)},Ff:{Pf(a){var b={};b.dev=8192===(a.mode&61440)?a.id:1;b.ino=a.id;b.mode=a.mode;b.nlink=1;b.uid=0;b.gid=0;b.rdev=a.rdev;z(a.mode)?b.size=4096:x.isFile(a.mode)?b.size=a.Mf:40960===(a.mode&61440)?b.size=a.link.length:b.size=0;b.atime=new Date(a.atime);b.mtime=new Date(a.mtime);b.ctime=new Date(a.ctime);b.blksize=4096;b.blocks=Math.ceil(b.size/b.blksize);return b},Rf(a,b){for(var c of["mode","atime","mtime","ctime"])null!=b[c]&&(a[c]=b[c]);void 0!==b.size&&(b=b.size,a.Mf!=b&&(0==b?
(a.Hf=null,a.Mf=0):(c=a.Hf,a.Hf=new Uint8Array(b),c&&a.Hf.set(c.subarray(0,Math.min(b,a.Mf))),a.Mf=b)))},lookup(){y.lg||(y.lg=new x.Ef(44),y.lg.stack="<generic error, no stack>");throw y.lg;},Wf(a,b,c,d){return y.createNode(a,b,c,d)},rename(a,b,c){try{var d=mb(b,c)}catch(h){}if(d){if(z(a.mode))for(var f in d.Hf)throw new x.Ef(55);nb(d)}delete a.parent.Hf[a.name];b.Hf[c]=a;a.name=c;b.ctime=b.mtime=a.parent.ctime=a.parent.mtime=Date.now()},unlink(a,b){delete a.Hf[b];a.ctime=a.mtime=Date.now()},rmdir(a,
b){var c=mb(a,b),d;for(d in c.Hf)throw new x.Ef(55);delete a.Hf[b];a.ctime=a.mtime=Date.now()},readdir(a){return[".","..",...Object.keys(a.Hf)]},symlink(a,b,c){a=y.createNode(a,b,41471,0);a.link=c;return a},readlink(a){if(40960!==(a.mode&61440))throw new x.Ef(28);return a.link}},Gf:{read(a,b,c,d,f){var h=a.node.Hf;if(f>=a.node.Mf)return 0;a=Math.min(a.node.Mf-f,d);if(8<a&&h.subarray)b.set(h.subarray(f,f+a),c);else for(d=0;d<a;d++)b[c+d]=h[f+d];return a},write(a,b,c,d,f,h){b.buffer===g.buffer&&(h=
!1);if(!d)return 0;a=a.node;a.mtime=a.ctime=Date.now();if(b.subarray&&(!a.Hf||a.Hf.subarray)){if(h)return a.Hf=b.subarray(c,c+d),a.Mf=d;if(0===a.Mf&&0===f)return a.Hf=b.slice(c,c+d),a.Mf=d;if(f+d<=a.Mf)return a.Hf.set(b.subarray(c,c+d),f),d}h=f+d;var k=a.Hf?a.Hf.length:0;k>=h||(h=Math.max(h,k*(1048576>k?2:1.125)>>>0),0!=k&&(h=Math.max(h,256)),k=a.Hf,a.Hf=new Uint8Array(h),0<a.Mf&&a.Hf.set(k.subarray(0,a.Mf),0));if(a.Hf.subarray&&b.subarray)a.Hf.set(b.subarray(c,c+d),f);else for(h=0;h<d;h++)a.Hf[f+
h]=b[c+h];a.Mf=Math.max(a.Mf,f+d);return d},Nf(a,b,c){1===c?b+=a.position:2===c&&x.isFile(a.node.mode)&&(b+=a.node.Mf);if(0>b)throw new x.Ef(28);return b},bg(a,b,c,d,f){if(!x.isFile(a.node.mode))throw new x.Ef(43);a=a.node.Hf;if(f&2||!a||a.buffer!==g.buffer){d=!0;f=lb(b);if(!f)throw new x.Ef(48);if(a){if(0<c||c+b<a.length)a.subarray?a=a.subarray(c,c+b):a=Array.prototype.slice.call(a,c,c+b);g.set(a,f)}}else d=!1,f=a.byteOffset;return{Df:f,Ag:d}},eg(a,b,c,d){y.Gf.write(a,b,0,d,c,!1);return 0}}},ob=
(a,b)=>{var c=0;a&&(c|=365);b&&(c|=146);return c},pb=async a=>{a=await ha(a);return new Uint8Array(a)},qb=0,rb=null,sb=()=>{qb--;e.monitorRunDependencies?.(qb);if(0==qb&&rb){var a=rb;rb=null;a()}},tb=()=>{qb++;e.monitorRunDependencies?.(qb)},ub=[],vb=async(a,b)=>{"undefined"!=typeof Browser&&Browser.hg();for(var c of ub)if(c.canHandle(b))return c.handle(a,b);return a},xb=async(a,b,c,d,f,h,k,m)=>{var u=b?Za(Sa(a+"/"+b)):a,t=\`cp \${u}\`;tb(t);try{var C=c;"string"==typeof c&&(C=await pb(c));C=await vb(C,
u);m?.();h||wb(a,b,C,d,f,k)}finally{sb(t)}};function gb(a,b){x.Dg[a]={Gf:b}}function z(a){return 16384===(a&61440)}function mb(a,b){var c=z(a.mode)?(c=yb(a,"x"))?c:a.Ff.lookup?0:2:54;if(c)throw new x.Ef(c);for(c=x.Sf[zb(a.id,b)];c;c=c.cg){var d=c.name;if(c.parent.id===a.id&&d===b)return c}return x.lookup(a,b)}function nb(a){var b=zb(a.parent.id,a.name);if(x.Sf[b]===a)x.Sf[b]=a.cg;else for(b=x.Sf[b];b;){if(b.cg===a){b.cg=a.cg;break}b=b.cg}}
function wb(a,b,c,d,f,h){var k=b;a&&(a="string"==typeof a?a:Ab(a),k=b?Sa(a+"/"+b):a);a=ob(d,f);k=x.create(k,a);if(c){if("string"==typeof c){b=Array(c.length);d=0;for(f=c.length;d<f;++d)b[d]=c.charCodeAt(d);c=b}x.chmod(k,a|146);b=x.open(k,577);x.write(b,c,0,c.length,0,h);x.close(b);x.chmod(k,a)}}
function A(a,b={}){if(!a)throw new x.Ef(44);b.gg??(b.gg=!0);"/"===a.charAt(0)||(a=x.cwd()+"/"+a);var c=0;a:for(;40>c;c++){a=a.split("/").filter(m=>!!m);for(var d=x.root,f="/",h=0;h<a.length;h++){var k=h===a.length-1;if(k&&b.parent)break;if("."!==a[h])if(".."===a[h])if(f=Ta(f),x.tg(d)){a=f+"/"+a.slice(h+1).join("/");c--;continue a}else d=d.parent;else{f=Sa(f+"/"+a[h]);try{d=mb(d,a[h])}catch(m){if(44===m?.Lf&&k&&b.uh)return{path:f};throw m;}!d.Qf||k&&!b.gg||(d=d.Qf.root);if(40960===(d.mode&61440)&&
(!k||b.Of)){if(!d.Ff.readlink)throw new x.Ef(52);d=d.Ff.readlink(d);"/"===d.charAt(0)||(d=Ta(f)+"/"+d);a=d+"/"+a.slice(h+1).join("/");continue a}}}return{path:f,node:d}}throw new x.Ef(32);}function Ab(a){for(var b;;){if(x.tg(a))return a=a.Kf.Hg,b?"/"!==a[a.length-1]?\`\${a}/\${b}\`:a+b:a;b=b?\`\${a.name}/\${b}\`:a.name;a=a.parent}}function zb(a,b){for(var c=0,d=0;d<b.length;d++)c=(c<<5)-c+b.charCodeAt(d)|0;return(a+c>>>0)%x.Sf.length}function Bb(a){var b=zb(a.parent.id,a.name);a.cg=x.Sf[b];x.Sf[b]=a}
function Cb(a){var b=["r","w","rw"][a&3];a&512&&(b+="w");return b}function yb(a,b){if(x.Gg)return 0;if(!b.includes("r")||a.mode&292){if(b.includes("w")&&!(a.mode&146)||b.includes("x")&&!(a.mode&73))return 2}else return 2;return 0}function Db(a,b){if(!z(a.mode))return 54;try{return mb(a,b),20}catch(c){}return yb(a,"wx")}
function Eb(a,b,c){try{var d=mb(a,b)}catch(f){return f.Lf}if(a=yb(a,"wx"))return a;if(c){if(!z(d.mode))return 54;if(x.tg(d)||Ab(d)===x.cwd())return 10}else if(z(d.mode))return 31;return 0}function Fb(a,b){if(!a)throw new x.Ef(b);return a}function B(a){a=x.Tg(a);if(!a)throw new x.Ef(8);return a}function Gb(a,b=-1){a=Object.assign(new x.Mg,a);if(-1==b)a:{for(b=0;b<=x.Og;b++)if(!x.streams[b])break a;throw new x.Ef(33);}a.fd=b;return x.streams[b]=a}
function Hb(a,b=-1){a=Gb(a,b);a.Gf?.Hh?.(a);return a}function Ib(a,b,c){var d=a?.Gf.Rf;a=d?a:b;d??=b.Ff.Rf;Fb(d,63);d(a,c)}function Jb(a){var b=[];for(a=[a];a.length;){var c=a.pop();b.push(c);a.push(...c.fg)}return b}function Kb(a){var b={zh:4096,Kh:4096,blocks:1E6,yh:5E5,xh:5E5,files:x.vg,Ih:x.vg-1,Lh:42,flags:2,Qh:255};a.Ff.Jg&&Object.assign(b,a.Ff.Jg(a.Kf.vh.root));return b}function Lb(a,b,c){"undefined"==typeof c&&(c=b,b=438);return x.Wf(a,b|8192,c)}
function Mb(a,b,c,d){Ib(a,b,{mode:c&4095|b.mode&-4096,ctime:Date.now(),Eg:d})}function Nb(a,b,c){if(z(b.mode))throw new x.Ef(31);if(!x.isFile(b.mode))throw new x.Ef(28);var d=yb(b,"w");if(d)throw new x.Ef(d);Ib(a,b,{size:c,timestamp:Date.now()})}function Ob(a,b){a="string"==typeof a?a:Ab(a);for(b=b.split("/").reverse();b.length;){var c=b.pop();if(c){var d=Sa(a+"/"+c);try{x.mkdir(d)}catch(f){if(20!=f.Lf)throw f;}a=d}}return d}
function Pb(a,b,c,d){a="string"==typeof a?a:Ab(a);b=Sa(a+"/"+b);return x.create(b,ob(c,d))}function Qb(a){if(!(a.sh||a.th||a.link||a.Hf))if("undefined"!=typeof XMLHttpRequest)r("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{a.Hf=ia(a.url)}catch(b){throw new x.Ef(29);}}
function Rb(a,b,c,d,f){function h(q,K,X,Y,W){q=q.node.Hf;if(W>=q.length)return 0;Y=Math.min(q.length-W,Y);if(q.slice)for(var U=0;U<Y;U++)K[X+U]=q[W+U];else for(U=0;U<Y;U++)K[X+U]=q.get(W+U);return Y}class k{kg=!1;Uf=[];jg=void 0;yg=0;xg=0;get(q){if(!(q>this.length-1||0>q)){var K=q%this.chunkSize;return this.jg(q/this.chunkSize|0)[K]}}Ng(q){this.jg=q}zg(){var q=new XMLHttpRequest;q.open("HEAD",c,!1);q.send(null);200<=q.status&&300>q.status||304===q.status||r("Couldn't load "+c+". Status: "+q.status);
var K=Number(q.getResponseHeader("Content-length")),X,Y=(X=q.getResponseHeader("Accept-Ranges"))&&"bytes"===X;q=(X=q.getResponseHeader("Content-Encoding"))&&"gzip"===X;var W=1048576;Y||(W=K);var U=this;U.Ng(Na=>{var Xa=Na*W,Oa=(Na+1)*W-1;Oa=Math.min(Oa,K-1);if("undefined"==typeof U.Uf[Na]){var li=U.Uf;Xa>Oa&&r("invalid range ("+Xa+", "+Oa+") or no bytes requested!");Oa>K-1&&r("only "+K+" bytes available! programmer error!");var Z=new XMLHttpRequest;Z.open("GET",c,!1);K!==W&&Z.setRequestHeader("Range",
"bytes="+Xa+"-"+Oa);Z.responseType="arraybuffer";Z.overrideMimeType&&Z.overrideMimeType("text/plain; charset=x-user-defined");Z.send(null);200<=Z.status&&300>Z.status||304===Z.status||r("Couldn't load "+c+". Status: "+Z.status);Xa=void 0!==Z.response?new Uint8Array(Z.response||[]):db(Z.responseText||"",!0);li[Na]=Xa}"undefined"==typeof U.Uf[Na]&&r("doXHR failed!");return U.Uf[Na]});if(q||!K)W=K=1,W=K=this.jg(0).length,ka("LazyFiles on gzip forces download of the whole file when length is accessed");
this.yg=K;this.xg=W;this.kg=!0}get length(){this.kg||this.zg();return this.yg}get chunkSize(){this.kg||this.zg();return this.xg}}if("undefined"!=typeof XMLHttpRequest){ba||r("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var m=new k;var u=void 0}else u=c,m=void 0;var t=Pb(a,b,d,f);m?t.Hf=m:u&&(t.Hf=null,t.url=u);Object.defineProperties(t,{Mf:{get:function(){return this.Hf.length}}});var C={};Object.keys(t.Gf).forEach(q=>{var K=
t.Gf[q];C[q]=(...X)=>{Qb(t);return K(...X)}});C.read=(q,K,X,Y,W)=>{Qb(t);return h(q,K,X,Y,W)};C.bg=(q,K,X)=>{Qb(t);var Y=lb(K);if(!Y)throw new x.Ef(48);h(q,g,Y,K,X);return{Df:Y,Ag:!0}};t.Gf=C;return t}
var x={root:null,fg:[],Dg:{},streams:[],vg:1,Sf:null,Cg:"/",rg:!1,Gg:!0,Rg:null,ig:0,Ig:{},Ef:class{name="ErrnoError";constructor(a){this.Lf=a}},Mg:class{Uf={};node=null;get object(){return this.node}set object(a){this.node=a}get flags(){return this.Uf.flags}set flags(a){this.Uf.flags=a}get position(){return this.Uf.position}set position(a){this.Uf.position=a}},Lg:class{Ff={};Gf={};Qf=null;constructor(a,b,c,d){a||=this;this.parent=a;this.Kf=a.Kf;this.id=x.vg++;this.name=b;this.mode=c;this.rdev=d;
this.atime=this.mtime=this.ctime=Date.now()}get read(){return 365===(this.mode&365)}set read(a){a?this.mode|=365:this.mode&=-366}get write(){return 146===(this.mode&146)}set write(a){a?this.mode|=146:this.mode&=-147}get th(){return z(this.mode)}get sh(){return 8192===(this.mode&61440)}},createNode(a,b,c,d){a=new x.Lg(a,b,c,d);Bb(a);return a},tg(a){return a===a.parent},isFile(a){return 32768===(a&61440)},isFIFO(a){return 4096===(a&61440)},isSocket(a){return 49152===(a&49152)},Og:4096,Tg:a=>x.streams[a],
Pg:{open(a){a.Gf=x.Sg(a.node.rdev).Gf;a.Gf.open?.(a)},Nf(){throw new x.Ef(70);}},ug:a=>a>>8,Oh:a=>a&255,ag:(a,b)=>a<<8|b,Sg:a=>x.Dg[a],Kg(a,b){function c(k){x.ig--;return b(k)}function d(k){if(k){if(!d.Qg)return d.Qg=!0,c(k)}else++h>=f.length&&c(null)}"function"==typeof a&&(b=a,a=!1);x.ig++;1<x.ig&&la(\`warning: \${x.ig} FS.syncfs operations in flight at once, probably just doing extra work\`);var f=Jb(x.root.Kf),h=0;f.forEach(k=>{if(!k.type.Kg)return d(null);k.type.Kg(k,a,d)})},Kf(a,b,c){var d="/"===
c;if(d&&x.root)throw new x.Ef(10);if(!d&&c){var f=A(c,{gg:!1});c=f.path;f=f.node;if(f.Qf)throw new x.Ef(10);if(!z(f.mode))throw new x.Ef(54);}b={type:a,vh:b,Hg:c,fg:[]};a=a.Kf(b);a.Kf=b;b.root=a;d?x.root=a:f&&(f.Qf=b,f.Kf&&f.Kf.fg.push(b));return a},Uh(a){a=A(a,{gg:!1});if(!a.node.Qf)throw new x.Ef(28);a=a.node;var b=a.Qf,c=Jb(b);Object.keys(x.Sf).forEach(d=>{for(d=x.Sf[d];d;){var f=d.cg;c.includes(d.Kf)&&nb(d);d=f}});a.Qf=null;a.Kf.fg.splice(a.Kf.fg.indexOf(b),1)},lookup(a,b){return a.Ff.lookup(a,
b)},Wf(a,b,c){var d=A(a,{parent:!0}).node;a=Ua(a);if(!a)throw new x.Ef(28);if("."===a||".."===a)throw new x.Ef(20);var f=Db(d,a);if(f)throw new x.Ef(f);if(!d.Ff.Wf)throw new x.Ef(63);return d.Ff.Wf(d,a,b,c)},Jg(a){return Kb(A(a,{Of:!0}).node)},Th(a){return Kb(a.node)},create(a,b=438){return x.Wf(a,b&4095|32768,0)},mkdir(a,b=511){return x.Wf(a,b&1023|16384,0)},Ph(a,b){var c=a.split("/"),d="",f;for(f of c)if(f){if(d||"/"===a.charAt(0))d+="/";d+=f;try{x.mkdir(d,b)}catch(h){if(20!=h.Lf)throw h;}}},symlink(a,
b){if(!Za(a))throw new x.Ef(44);var c=A(b,{parent:!0}).node;if(!c)throw new x.Ef(44);b=Ua(b);var d=Db(c,b);if(d)throw new x.Ef(d);if(!c.Ff.symlink)throw new x.Ef(63);return c.Ff.symlink(c,b,a)},rename(a,b){var c=Ta(a),d=Ta(b),f=Ua(a),h=Ua(b);var k=A(a,{parent:!0});var m=k.node;k=A(b,{parent:!0});k=k.node;if(!m||!k)throw new x.Ef(44);if(m.Kf!==k.Kf)throw new x.Ef(75);var u=mb(m,f);a=$a(a,d);if("."!==a.charAt(0))throw new x.Ef(28);a=$a(b,c);if("."!==a.charAt(0))throw new x.Ef(55);try{var t=mb(k,h)}catch(C){}if(u!==
t){b=z(u.mode);if(f=Eb(m,f,b))throw new x.Ef(f);if(f=t?Eb(k,h,b):Db(k,h))throw new x.Ef(f);if(!m.Ff.rename)throw new x.Ef(63);if(u.Qf||t&&t.Qf)throw new x.Ef(10);if(k!==m&&(f=yb(m,"w")))throw new x.Ef(f);nb(u);try{m.Ff.rename(u,k,h),u.parent=k}catch(C){throw C;}finally{Bb(u)}}},rmdir(a){var b=A(a,{parent:!0}).node;a=Ua(a);var c=mb(b,a),d=Eb(b,a,!0);if(d)throw new x.Ef(d);if(!b.Ff.rmdir)throw new x.Ef(63);if(c.Qf)throw new x.Ef(10);b.Ff.rmdir(b,a);nb(c)},readdir(a){a=A(a,{Of:!0}).node;return Fb(a.Ff.readdir,
54)(a)},unlink(a){var b=A(a,{parent:!0}).node;if(!b)throw new x.Ef(44);a=Ua(a);var c=mb(b,a),d=Eb(b,a,!1);if(d)throw new x.Ef(d);if(!b.Ff.unlink)throw new x.Ef(63);if(c.Qf)throw new x.Ef(10);b.Ff.unlink(b,a);nb(c)},readlink(a){a=A(a).node;if(!a)throw new x.Ef(44);if(!a.Ff.readlink)throw new x.Ef(28);return a.Ff.readlink(a)},stat(a,b){a=A(a,{Of:!b}).node;return Fb(a.Ff.Pf,63)(a)},fstat(a){var b=B(a);a=b.node;var c=b.Gf.Pf;b=c?b:a;c??=a.Ff.Pf;Fb(c,63);return c(b)},lstat(a){return x.stat(a,!0)},chmod(a,
b,c){a="string"==typeof a?A(a,{Of:!c}).node:a;Mb(null,a,b,c)},lchmod(a,b){x.chmod(a,b,!0)},fchmod(a,b){a=B(a);Mb(a,a.node,b,!1)},chown(a,b,c,d){a="string"==typeof a?A(a,{Of:!d}).node:a;Ib(null,a,{timestamp:Date.now(),Eg:d})},lchown(a,b,c){x.chown(a,b,c,!0)},fchown(a){a=B(a);Ib(a,a.node,{timestamp:Date.now(),Eg:!1})},truncate(a,b){if(0>b)throw new x.Ef(28);a="string"==typeof a?A(a,{Of:!0}).node:a;Nb(null,a,b)},Mh(a,b){a=B(a);if(0>b||0===(a.flags&2097155))throw new x.Ef(28);Nb(a,a.node,b)},Vh(a,b,c){a=
A(a,{Of:!0}).node;Fb(a.Ff.Rf,63)(a,{atime:b,mtime:c})},open(a,b,c=438){if(""===a)throw new x.Ef(44);if("string"==typeof b){var d={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[b];if("undefined"==typeof d)throw Error(\`Unknown file open mode: \${b}\`);b=d}c=b&64?c&4095|32768:0;if("object"==typeof a)d=a;else{var f=a.endsWith("/");a=A(a,{Of:!(b&131072),uh:!0});d=a.node;a=a.path}var h=!1;if(b&64)if(d){if(b&128)throw new x.Ef(20);}else{if(f)throw new x.Ef(31);d=x.Wf(a,c|511,0);h=!0}if(!d)throw new x.Ef(44);
8192===(d.mode&61440)&&(b&=-513);if(b&65536&&!z(d.mode))throw new x.Ef(54);if(!h&&(f=d?40960===(d.mode&61440)?32:z(d.mode)&&("r"!==Cb(b)||b&576)?31:yb(d,Cb(b)):44))throw new x.Ef(f);b&512&&!h&&x.truncate(d,0);b&=-131713;f=Gb({node:d,path:Ab(d),flags:b,seekable:!0,position:0,Gf:d.Gf,wh:[],error:!1});f.Gf.open&&f.Gf.open(f);h&&x.chmod(d,c&511);!e.logReadFiles||b&1||a in x.Ig||(x.Ig[a]=1);return f},close(a){if(null===a.fd)throw new x.Ef(8);a.qg&&(a.qg=null);try{a.Gf.close&&a.Gf.close(a)}catch(b){throw b;
}finally{x.streams[a.fd]=null}a.fd=null},Nf(a,b,c){if(null===a.fd)throw new x.Ef(8);if(!a.seekable||!a.Gf.Nf)throw new x.Ef(70);if(0!=c&&1!=c&&2!=c)throw new x.Ef(28);a.position=a.Gf.Nf(a,b,c);a.wh=[];return a.position},read(a,b,c,d,f){if(0>d||0>f)throw new x.Ef(28);if(null===a.fd)throw new x.Ef(8);if(1===(a.flags&2097155))throw new x.Ef(8);if(z(a.node.mode))throw new x.Ef(31);if(!a.Gf.read)throw new x.Ef(28);var h="undefined"!=typeof f;if(!h)f=a.position;else if(!a.seekable)throw new x.Ef(70);b=
a.Gf.read(a,b,c,d,f);h||(a.position+=b);return b},write(a,b,c,d,f,h){if(0>d||0>f)throw new x.Ef(28);if(null===a.fd)throw new x.Ef(8);if(0===(a.flags&2097155))throw new x.Ef(8);if(z(a.node.mode))throw new x.Ef(31);if(!a.Gf.write)throw new x.Ef(28);a.seekable&&a.flags&1024&&x.Nf(a,0,2);var k="undefined"!=typeof f;if(!k)f=a.position;else if(!a.seekable)throw new x.Ef(70);b=a.Gf.write(a,b,c,d,f,h);k||(a.position+=b);return b},bg(a,b,c,d,f){if(0!==(d&2)&&0===(f&2)&&2!==(a.flags&2097155))throw new x.Ef(2);
if(1===(a.flags&2097155))throw new x.Ef(2);if(!a.Gf.bg)throw new x.Ef(43);if(!b)throw new x.Ef(28);return a.Gf.bg(a,b,c,d,f)},eg(a,b,c,d,f){return a.Gf.eg?a.Gf.eg(a,b,c,d,f):0},sg(a,b,c){if(!a.Gf.sg)throw new x.Ef(59);return a.Gf.sg(a,b,c)},readFile(a,b={}){b.flags=b.flags||0;b.encoding=b.encoding||"binary";"utf8"!==b.encoding&&"binary"!==b.encoding&&r(\`Invalid encoding type "\${b.encoding}"\`);var c=x.open(a,b.flags);a=x.stat(a).size;var d=new Uint8Array(a);x.read(c,d,0,a,0);"utf8"===b.encoding&&(d=
v(d));x.close(c);return d},writeFile(a,b,c={}){c.flags=c.flags||577;a=x.open(a,c.flags,c.mode);"string"==typeof b&&(b=new Uint8Array(db(b,!0)));ArrayBuffer.isView(b)?x.write(a,b,0,b.byteLength,void 0,c.Fh):r("Unsupported data type");x.close(a)},cwd:()=>x.Cg,chdir(a){a=A(a,{Of:!0});if(null===a.node)throw new x.Ef(44);if(!z(a.node.mode))throw new x.Ef(54);var b=yb(a.node,"x");if(b)throw new x.Ef(b);x.Cg=a.path},hg(a,b,c){x.rg=!0;a??=e.stdin;b??=e.stdout;c??=e.stderr;a?x.Yf("/dev","stdin",a):x.symlink("/dev/tty",
"/dev/stdin");b?x.Yf("/dev","stdout",null,b):x.symlink("/dev/tty","/dev/stdout");c?x.Yf("/dev","stderr",null,c):x.symlink("/dev/tty1","/dev/stderr");x.open("/dev/stdin",0);x.open("/dev/stdout",1);x.open("/dev/stderr",1)},Sh(){x.rg=!1;for(var a of x.streams)a&&x.close(a)},Jh(a,b){try{var c=A(a,{Of:!b});a=c.path}catch(h){}var d=!1,f=null;try{c=A(a,{parent:!0}),Ua(a),c=A(a,{Of:!b}),d=!0,f=c.node}catch(h){}return d?f:null},Yf(a,b,c,d){a=Va("string"==typeof a?a:Ab(a),b);b=ob(!!c,!!d);var f;(f=x.Yf).ug??
(f.ug=64);f=x.ag(x.Yf.ug++,0);gb(f,{open(h){h.seekable=!1},close(){d?.buffer?.length&&d(10)},read(h,k,m,u){for(var t=0,C=0;C<u;C++){try{var q=c()}catch(K){throw new x.Ef(29);}if(void 0===q&&0===t)throw new x.Ef(6);if(null===q||void 0===q)break;t++;k[m+C]=q}t&&(h.node.atime=Date.now());return t},write(h,k,m,u){for(var t=0;t<u;t++)try{d(k[m+t])}catch(C){throw new x.Ef(29);}u&&(h.node.mtime=h.node.ctime=Date.now());return t}});return Lb(a,b,f)}};
function Sb(a,b,c){if("/"===b.charAt(0))return b;a=-100===a?x.cwd():B(a).path;if(0==b.length){if(!c)throw new x.Ef(44);return a}return a+"/"+b}
function Tb(a,b){p[a>>2]=b.dev;p[a+4>>2]=b.mode;p[a+8>>2]=b.nlink;p[a+12>>2]=b.uid;p[a+16>>2]=b.gid;p[a+20>>2]=b.rdev;ua[a+24>>3]=BigInt(b.size);n[a+32>>2]=4096;n[a+36>>2]=b.blocks;var c=b.atime.getTime(),d=b.mtime.getTime(),f=b.ctime.getTime();ua[a+40>>3]=BigInt(Math.floor(c/1E3));p[a+48>>2]=c%1E3*1E6;ua[a+56>>3]=BigInt(Math.floor(d/1E3));p[a+64>>2]=d%1E3*1E6;ua[a+72>>3]=BigInt(Math.floor(f/1E3));p[a+80>>2]=f%1E3*1E6;ua[a+88>>3]=BigInt(b.ino);return 0}
var Pa=void 0,Ub=a=>0===a%4&&(0!==a%100||0===a%400),Vb=[0,31,60,91,121,152,182,213,244,274,305,335],Wb=[0,31,59,90,120,151,181,212,243,273,304,334],Xb=[],Yb={},$b=()=>{if(!Zb){var a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:("object"==typeof navigator&&navigator.language||"C").replace("-","_")+".UTF-8",_:da||"./this.program"},b;for(b in Yb)void 0===Yb[b]?delete a[b]:a[b]=Yb[b];var c=[];for(b in a)c.push(\`\${b}=\${a[b]}\`);Zb=c}return Zb},Zb,ac=[],bc,cc=a=>{var b=
ac[a];b||(ac[a]=b=bc.get(a));return b};x.Gh=(a,b,c,d,f,h,k,m,u,t)=>{xb(a,b,c,d,f,m,u,t).then(h).catch(k)};x.Rh=xb;x.Sf=Array(4096);x.Kf(y,{},"/");x.mkdir("/tmp");x.mkdir("/home");x.mkdir("/home/web_user");
(function(){x.mkdir("/dev");gb(x.ag(1,3),{read:()=>0,write:(d,f,h,k)=>k,Nf:()=>0});Lb("/dev/null",x.ag(1,3));fb(x.ag(5,0),ib);fb(x.ag(6,0),jb);Lb("/dev/tty",x.ag(5,0));Lb("/dev/tty1",x.ag(6,0));var a=new Uint8Array(1024),b=0,c=()=>{0===b&&(Ya(a),b=a.byteLength);return a[--b]};x.Yf("/dev","random",c);x.Yf("/dev","urandom",c);x.mkdir("/dev/shm");x.mkdir("/dev/shm/tmp")})();
(function(){x.mkdir("/proc");var a=x.mkdir("/proc/self");x.mkdir("/proc/self/fd");x.Kf({Kf(){var b=x.createNode(a,"fd",16895,73);b.Gf={Nf:y.Gf.Nf};b.Ff={lookup(c,d){c=+d;var f=B(c);c={parent:null,Kf:{Hg:"fake"},Ff:{readlink:()=>f.path},id:c+1};return c.parent=c},readdir(){return Array.from(x.streams.entries()).filter(([,c])=>c).map(([c])=>c.toString())}};return b}},{},"/proc/self/fd")})();x.Rg={MEMFS:y};e.noExitRuntime&&(Ha=e.noExitRuntime);e.preloadPlugins&&(ub=e.preloadPlugins);e.print&&(ka=e.print);
e.printErr&&(la=e.printErr);e.wasmBinary&&(ma=e.wasmBinary);e.thisProgram&&(da=e.thisProgram);if(e.preInit)for("function"==typeof e.preInit&&(e.preInit=[e.preInit]);0<e.preInit.length;)e.preInit.shift()();e.addRunDependency=tb;e.removeRunDependency=sb;e.setValue=Ia;e.getValue=Ga;e.FS_preloadFile=xb;e.FS_unlink=(...a)=>x.unlink(...a);e.FS_createPath=(...a)=>Ob(...a);e.FS_createDevice=(...a)=>x.Yf(...a);e.FS=x;e.FS_createDataFile=(...a)=>wb(...a);e.FS_createLazyFile=(...a)=>Rb(...a);
var dc={408524:a=>{e.TesseractProgress&&e.TesseractProgress(a)},408593:a=>{e.TesseractProgress&&e.TesseractProgress(a)}},ec,fc,gc,hc,ic,jc,kc,lc,mc,nc,oc,pc,qc,rc,sc,tc,uc,vc,wc,xc,yc,zc,Ac,Bc,Cc,Dc,Ec,Fc,Gc,Hc,Ic,Jc,Kc,Lc,Mc,Nc,Oc,Pc,Qc,Rc,Sc,Tc,Uc,Vc,Wc,Xc,Yc,Zc,$c,ad,bd,cd,dd,ed,fd,gd,hd,jd,kd,ld,md,nd,od,pd,qd,rd,sd,td,ud,vd,wd,xd,yd,zd,Ad,Bd,Cd,Dd,Ed,Fd,Gd,Hd,Id,Jd,Kd,Ld,Md,Nd,Od,Pd,Qd,Rd,Sd,Td,Ud,Vd,Wd,Xd,Yd,Zd,$d,ae,be,ce,de,ee,fe,ge,he,ie,je,ke,le,me,ne,oe,pe,qe,re,se,te,ue,ve,we,xe,ye,ze,
Ae,Be,Ce,De,Ee,Fe,Ge,He,Ie,Je,Ke,Le,Me,Ne,Oe,Pe,Qe,Re,Se,Te,Ue,Ve,We,Xe,Ye,Ze,$e,af,bf,cf,df,ef,ff,gf,hf,jf,kf,lf,mf,nf,of,pf,qf,rf,sf,tf,uf,vf,wf,xf,yf,zf,Af,Bf,Cf,Df,Ef,Ff,Gf,Hf,If,Jf,Kf,Lf,Mf,Nf,Of,Pf,Qf,Rf,Sf,Tf,Uf,Vf,Wf,Xf,Yf,Zf,$f,ag,bg,cg,dg,eg,fg,gg,hg,ig,jg,kg,lg,mg,ng,og,pg,qg,rg,sg,tg,ug,vg,wg,xg,yg,zg,Ag,Bg,Cg,Dg,Eg,Fg,Gg,Hg,Ig,Jg,Kg,Lg,Mg,Ng,Og,Pg,Qg,Rg,Sg,Tg,Ug,Vg,Wg,Xg,Yg,Zg,$g,ah,bh,ch,dh,eh,fh,gh,hh,ih,jh,kh,lh,mh,nh,oh,ph,qh,rh,sh,th,uh,vh,wh,xh,yh,zh,Ah,Bh,Ch,Dh,Eh,Fh,Gh,Hh,Ih,
kb,Jh,Kh,Lh,Xh={P:function(){r("missing function: _ZN9tesseract11TessBaseAPI10GetOsdTextEi")},S:function(){r("missing function: _ZN9tesseract11TessBaseAPI23ClearAdaptiveClassifierEv")},J:function(){r("missing function: _ZN9tesseract11TessBaseAPI8DetectOSEPNS_9OSResultsE")},y:function(){r("missing function: _ZNK9tesseract9OSResults12print_scoresEv")},a:(a,b,c,d)=>r(\`Assertion failed: \${a?v(l,a):""}, at: \`+[b?b?v(l,b):"":"unknown filename",c,d?d?v(l,d):"":"unknown function"]),k:(a,b,c)=>{(new Ka(a)).hg(b,
c);La=a;Ma++;throw La;},p:function(a,b,c){Pa=c;try{var d=B(a);switch(b){case 0:var f=Qa();if(0>f)break;for(;x.streams[f];)f++;return Hb(d,f).fd;case 1:case 2:return 0;case 3:return d.flags;case 4:return f=Qa(),d.flags|=f,0;case 12:return f=Qa(),ra[f+0>>1]=2,0;case 13:case 14:return 0}return-28}catch(h){if("undefined"==typeof x||"ErrnoError"!==h.name)throw h;return-h.Lf}},K:function(a,b){try{return Tb(b,x.fstat(a))}catch(c){if("undefined"==typeof x||"ErrnoError"!==c.name)throw c;return-c.Lf}},H:function(a,
b){try{if(0===b)return-28;var c=x.cwd(),d=bb(c)+1;if(b<d)return-68;cb(c,l,a,b);return d}catch(f){if("undefined"==typeof x||"ErrnoError"!==f.name)throw f;return-f.Lf}},O:function(a,b,c){Pa=c;try{var d=B(a);switch(b){case 21509:return d.tty?0:-59;case 21505:if(!d.tty)return-59;if(d.tty.Xf.ph){a=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var f=Qa();n[f>>2]=25856;n[f+4>>2]=5;n[f+8>>2]=191;n[f+12>>2]=35387;for(var h=0;32>h;h++)g[f+h+17]=a[h]||0}return 0;case 21510:case 21511:case 21512:return d.tty?
0:-59;case 21506:case 21507:case 21508:if(!d.tty)return-59;if(d.tty.Xf.qh)for(f=Qa(),a=[],h=0;32>h;h++)a.push(g[f+h+17]);return 0;case 21519:if(!d.tty)return-59;f=Qa();return n[f>>2]=0;case 21520:return d.tty?-28:-59;case 21537:case 21531:return f=Qa(),x.sg(d,b,f);case 21523:if(!d.tty)return-59;d.tty.Xf.rh&&(h=[24,80],f=Qa(),ra[f>>1]=h[0],ra[f+2>>1]=h[1]);return 0;case 21524:return d.tty?0:-59;case 21515:return d.tty?0:-59;default:return-28}}catch(k){if("undefined"==typeof x||"ErrnoError"!==k.name)throw k;
return-k.Lf}},I:function(a,b,c,d){try{b=b?v(l,b):"";var f=d&256;b=Sb(a,b,d&4096);return Tb(c,f?x.lstat(b):x.stat(b))}catch(h){if("undefined"==typeof x||"ErrnoError"!==h.name)throw h;return-h.Lf}},n:function(a,b,c,d){Pa=d;try{b=b?v(l,b):"";b=Sb(a,b);var f=d?Qa():0;return x.open(b,c,f).fd}catch(h){if("undefined"==typeof x||"ErrnoError"!==h.name)throw h;return-h.Lf}},v:function(a){try{return a=a?v(l,a):"",x.rmdir(a),0}catch(b){if("undefined"==typeof x||"ErrnoError"!==b.name)throw b;return-b.Lf}},w:function(a,
b,c){try{b=b?v(l,b):"";b=Sb(a,b);if(c)if(512===c)x.rmdir(b);else return-28;else x.unlink(b);return 0}catch(d){if("undefined"==typeof x||"ErrnoError"!==d.name)throw d;return-d.Lf}},N:()=>r(""),Q:a=>{do{var b=p[a>>2];a+=4;var c=p[a>>2];a+=4;var d=p[a>>2];a+=4;b=b?v(l,b):"";Ob("/",Ta(b));wb(b,null,g.subarray(d,d+c),!0,!0,!0)}while(p[a>>2])},t:()=>{throw Infinity;},A:function(a,b){a=-9007199254740992>a||9007199254740992<a?NaN:Number(a);a=new Date(1E3*a);n[b>>2]=a.getUTCSeconds();n[b+4>>2]=a.getUTCMinutes();
n[b+8>>2]=a.getUTCHours();n[b+12>>2]=a.getUTCDate();n[b+16>>2]=a.getUTCMonth();n[b+20>>2]=a.getUTCFullYear()-1900;n[b+24>>2]=a.getUTCDay();n[b+28>>2]=(a.getTime()-Date.UTC(a.getUTCFullYear(),0,1,0,0,0,0))/864E5|0},B:function(a,b){a=-9007199254740992>a||9007199254740992<a?NaN:Number(a);a=new Date(1E3*a);n[b>>2]=a.getSeconds();n[b+4>>2]=a.getMinutes();n[b+8>>2]=a.getHours();n[b+12>>2]=a.getDate();n[b+16>>2]=a.getMonth();n[b+20>>2]=a.getFullYear()-1900;n[b+24>>2]=a.getDay();n[b+28>>2]=(Ub(a.getFullYear())?
Vb:Wb)[a.getMonth()]+a.getDate()-1|0;n[b+36>>2]=-(60*a.getTimezoneOffset());var c=(new Date(a.getFullYear(),6,1)).getTimezoneOffset(),d=(new Date(a.getFullYear(),0,1)).getTimezoneOffset();n[b+32>>2]=(c!=d&&a.getTimezoneOffset()==Math.min(d,c))|0},C:function(a){var b=new Date(n[a+20>>2]+1900,n[a+16>>2],n[a+12>>2],n[a+8>>2],n[a+4>>2],n[a>>2],0),c=n[a+32>>2],d=b.getTimezoneOffset(),f=(new Date(b.getFullYear(),6,1)).getTimezoneOffset(),h=(new Date(b.getFullYear(),0,1)).getTimezoneOffset(),k=Math.min(h,
f);0>c?n[a+32>>2]=Number(f!=h&&k==d):0<c!=(k==d)&&(f=Math.max(h,f),b.setTime(b.getTime()+6E4*((0<c?k:f)-d)));n[a+24>>2]=b.getDay();n[a+28>>2]=(Ub(b.getFullYear())?Vb:Wb)[b.getMonth()]+b.getDate()-1|0;n[a>>2]=b.getSeconds();n[a+4>>2]=b.getMinutes();n[a+8>>2]=b.getHours();n[a+12>>2]=b.getDate();n[a+16>>2]=b.getMonth();n[a+20>>2]=b.getYear();a=b.getTime();return BigInt(isNaN(a)?-1:a/1E3)},x:function(a,b,c,d,f,h,k){f=-9007199254740992>f||9007199254740992<f?NaN:Number(f);try{var m=B(d),u=x.bg(m,a,f,b,
c),t=u.Df;n[h>>2]=u.Ag;p[k>>2]=t;return 0}catch(C){if("undefined"==typeof x||"ErrnoError"!==C.name)throw C;return-C.Lf}},z:function(a,b,c,d,f,h){h=-9007199254740992>h||9007199254740992<h?NaN:Number(h);try{var k=B(f);if(c&2){c=h;if(!x.isFile(k.node.mode))throw new x.Ef(43);if(!(d&2)){var m=l.slice(a,a+b);x.eg(k,m,c,b,d)}}}catch(u){if("undefined"==typeof x||"ErrnoError"!==u.name)throw u;return-u.Lf}},D:(a,b,c,d)=>{var f=(new Date).getFullYear(),h=(new Date(f,0,1)).getTimezoneOffset();f=(new Date(f,
6,1)).getTimezoneOffset();p[a>>2]=60*Math.max(h,f);n[b>>2]=Number(h!=f);b=k=>{var m=Math.abs(k);return\`UTC\${0<=k?"-":"+"}\${String(Math.floor(m/60)).padStart(2,"0")}\${String(m%60).padStart(2,"0")}\`};a=b(h);b=b(f);f<h?(cb(a,l,c,17),cb(b,l,d,17)):(cb(a,l,d,17),cb(b,l,c,17))},M:function(a,b,c){if(!(0<=a&&3>=a))return 28;ua[c>>3]=BigInt(Math.round(1E6*(0===a?Date.now():performance.now())));return 0},s:(a,b,c)=>{Xb.length=0;for(var d;d=l[b++];){var f=105!=d;f&=112!=d;c+=f&&c%8?4:0;Xb.push(112==d?p[c>>2]:
106==d?ua[c>>3]:105==d?n[c>>2]:ta[c>>3]);c+=f?8:4}return dc[a](...Xb)},L:()=>Date.now(),u:a=>{var b=l.length;a>>>=0;if(2147483648<a)return!1;for(var c=1;4>=c;c*=2){var d=b*(1+.2/c);d=Math.min(d,a+100663296);a:{d=(Math.min(2147483648,65536*Math.ceil(Math.max(a,d)/65536))-qa.buffer.byteLength+65535)/65536|0;try{qa.grow(d);wa();var f=1;break a}catch(h){}f=void 0}if(f)return!0}return!1},F:(a,b)=>{var c=0,d=0,f;for(f of $b()){var h=b+c;p[a+d>>2]=h;c+=cb(f,l,h,Infinity)+1;d+=4}return 0},G:(a,b)=>{var c=
$b();p[a>>2]=c.length;a=0;for(var d of c)a+=bb(d)+1;p[b>>2]=a;return 0},R:a=>{Ha||(e.onExit?.(a),na=!0);ea(a,new Ba(a))},m:function(a){try{var b=B(a);x.close(b);return 0}catch(c){if("undefined"==typeof x||"ErrnoError"!==c.name)throw c;return c.Lf}},o:function(a,b,c,d){try{a:{var f=B(a);a=b;for(var h,k=b=0;k<c;k++){var m=p[a>>2],u=p[a+4>>2];a+=8;var t=x.read(f,g,m,u,h);if(0>t){var C=-1;break a}b+=t;if(t<u)break;"undefined"!=typeof h&&(h+=t)}C=b}p[d>>2]=C;return 0}catch(q){if("undefined"==typeof x||
"ErrnoError"!==q.name)throw q;return q.Lf}},E:function(a,b,c,d){b=-9007199254740992>b||9007199254740992<b?NaN:Number(b);try{if(isNaN(b))return 61;var f=B(a);x.Nf(f,b,c);ua[d>>3]=BigInt(f.position);f.qg&&0===b&&0===c&&(f.qg=null);return 0}catch(h){if("undefined"==typeof x||"ErrnoError"!==h.name)throw h;return h.Lf}},l:function(a,b,c,d){try{a:{var f=B(a);a=b;for(var h,k=b=0;k<c;k++){var m=p[a>>2],u=p[a+4>>2];a+=8;var t=x.write(f,g,m,u,h);if(0>t){var C=-1;break a}b+=t;if(t<u)break;"undefined"!=typeof h&&
(h+=t)}C=b}p[d>>2]=C;return 0}catch(q){if("undefined"==typeof x||"ErrnoError"!==q.name)throw q;return q.Lf}},c:Mh,e:Nh,b:Oh,h:Ph,i:Qh,d:Rh,f:Sh,g:Th,j:Uh,q:Vh,r:Wh};function Oh(a,b,c,d){var f=Lh();try{return cc(a)(b,c,d)}catch(h){Kh(f);if(h!==h+0)throw h;Jh(1,0)}}function Rh(a,b){var c=Lh();try{cc(a)(b)}catch(d){Kh(c);if(d!==d+0)throw d;Jh(1,0)}}function Mh(a,b){var c=Lh();try{return cc(a)(b)}catch(d){Kh(c);if(d!==d+0)throw d;Jh(1,0)}}
function Th(a,b,c,d){var f=Lh();try{cc(a)(b,c,d)}catch(h){Kh(f);if(h!==h+0)throw h;Jh(1,0)}}function Sh(a,b,c){var d=Lh();try{cc(a)(b,c)}catch(f){Kh(d);if(f!==f+0)throw f;Jh(1,0)}}function Nh(a,b,c){var d=Lh();try{return cc(a)(b,c)}catch(f){Kh(d);if(f!==f+0)throw f;Jh(1,0)}}function Ph(a,b,c,d,f){var h=Lh();try{return cc(a)(b,c,d,f)}catch(k){Kh(h);if(k!==k+0)throw k;Jh(1,0)}}function Uh(a,b,c,d,f){var h=Lh();try{cc(a)(b,c,d,f)}catch(k){Kh(h);if(k!==k+0)throw k;Jh(1,0)}}
function Qh(a,b,c,d,f,h){var k=Lh();try{return cc(a)(b,c,d,f,h)}catch(m){Kh(k);if(m!==m+0)throw m;Jh(1,0)}}function Wh(a,b,c,d,f,h,k,m,u,t){var C=Lh();try{cc(a)(b,c,d,f,h,k,m,u,t)}catch(q){Kh(C);if(q!==q+0)throw q;Jh(1,0)}}function Vh(a,b,c,d,f,h){var k=Lh();try{cc(a)(b,c,d,f,h)}catch(m){Kh(k);if(m!==m+0)throw m;Jh(1,0)}}
function Yh(){function a(){e.calledRun=!0;if(!na){va=!0;e.noFSInit||x.rg||x.hg();Zh.U();x.Gg=!1;oa?.(e);e.onRuntimeInitialized?.();if(e.postRun)for("function"==typeof e.postRun&&(e.postRun=[e.postRun]);e.postRun.length;){var b=e.postRun.shift();Da.push(b)}Ca(Da)}}if(0<qb)rb=Yh;else{if(e.preRun)for("function"==typeof e.preRun&&(e.preRun=[e.preRun]);e.preRun.length;)Fa();Ca(Ea);0<qb?rb=Yh:e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1);a()},1)):a()}}var Zh;
Zh=await (async function(){function a(c){Zh=c.exports;qa=Zh.T;wa();bc=Zh.da;c=Zh;e._emscripten_bind_ParagraphJustification___destroy___0=ec=c.V;e._emscripten_bind_BoolPtr___destroy___0=fc=c.W;e._emscripten_bind_TessResultRenderer_BeginDocument_1=gc=c.X;e._emscripten_bind_TessResultRenderer_AddImage_1=hc=c.Y;e._emscripten_bind_TessResultRenderer_EndDocument_0=ic=c.Z;e._emscripten_bind_TessResultRenderer_happy_0=jc=c._;e._emscripten_bind_TessResultRenderer_file_extension_0=kc=c.$;e._emscripten_bind_TessResultRenderer_title_0=
lc=c.aa;e._emscripten_bind_TessResultRenderer_imagenum_0=mc=c.ba;e._emscripten_bind_TessResultRenderer___destroy___0=nc=c.ca;e._emscripten_bind_LongStarPtr___destroy___0=oc=c.ea;e._emscripten_bind_VoidPtr___destroy___0=pc=c.fa;e._emscripten_bind_ResultIterator_ResultIterator_1=qc=c.ga;e._emscripten_bind_ResultIterator_Begin_0=rc=c.ha;e._emscripten_bind_ResultIterator_RestartParagraph_0=sc=c.ia;e._emscripten_bind_ResultIterator_IsWithinFirstTextlineOfParagraph_0=tc=c.ja;e._emscripten_bind_ResultIterator_RestartRow_0=
uc=c.ka;e._emscripten_bind_ResultIterator_Next_1=vc=c.la;e._emscripten_bind_ResultIterator_IsAtBeginningOf_1=wc=c.ma;e._emscripten_bind_ResultIterator_IsAtFinalElement_2=xc=c.na;e._emscripten_bind_ResultIterator_Cmp_1=yc=c.oa;e._emscripten_bind_ResultIterator_SetBoundingBoxComponents_2=zc=c.pa;e._emscripten_bind_ResultIterator_BoundingBox_5=Ac=c.qa;e._emscripten_bind_ResultIterator_BoundingBox_6=Bc=c.ra;e._emscripten_bind_ResultIterator_BoundingBoxInternal_5=Cc=c.sa;e._emscripten_bind_ResultIterator_Empty_1=
Dc=c.ta;e._emscripten_bind_ResultIterator_BlockType_0=Ec=c.ua;e._emscripten_bind_ResultIterator_BlockPolygon_0=Fc=c.va;e._emscripten_bind_ResultIterator_GetBinaryImage_1=Gc=c.wa;e._emscripten_bind_ResultIterator_GetImage_5=Hc=c.xa;e._emscripten_bind_ResultIterator_Baseline_5=Ic=c.ya;e._emscripten_bind_ResultIterator_RowAttributes_3=Jc=c.za;e._emscripten_bind_ResultIterator_Orientation_4=Kc=c.Aa;e._emscripten_bind_ResultIterator_ParagraphInfo_4=Lc=c.Ba;e._emscripten_bind_ResultIterator_ParagraphIsLtr_0=
Mc=c.Ca;e._emscripten_bind_ResultIterator_GetUTF8Text_1=Nc=c.Da;e._emscripten_bind_ResultIterator_SetLineSeparator_1=Oc=c.Ea;e._emscripten_bind_ResultIterator_SetParagraphSeparator_1=Pc=c.Fa;e._emscripten_bind_ResultIterator_Confidence_1=Qc=c.Ga;e._emscripten_bind_ResultIterator_WordFontAttributes_8=Rc=c.Ha;e._emscripten_bind_ResultIterator_WordRecognitionLanguage_0=Sc=c.Ia;e._emscripten_bind_ResultIterator_WordDirection_0=Tc=c.Ja;e._emscripten_bind_ResultIterator_WordIsFromDictionary_0=Uc=c.Ka;e._emscripten_bind_ResultIterator_WordIsNumeric_0=
Vc=c.La;e._emscripten_bind_ResultIterator_HasBlamerInfo_0=Wc=c.Ma;e._emscripten_bind_ResultIterator_HasTruthString_0=Xc=c.Na;e._emscripten_bind_ResultIterator_EquivalentToTruth_1=Yc=c.Oa;e._emscripten_bind_ResultIterator_WordTruthUTF8Text_0=Zc=c.Pa;e._emscripten_bind_ResultIterator_WordNormedUTF8Text_0=$c=c.Qa;e._emscripten_bind_ResultIterator_WordLattice_1=ad=c.Ra;e._emscripten_bind_ResultIterator_SymbolIsSuperscript_0=bd=c.Sa;e._emscripten_bind_ResultIterator_SymbolIsSubscript_0=cd=c.Ta;e._emscripten_bind_ResultIterator_SymbolIsDropcap_0=
dd=c.Ua;e._emscripten_bind_ResultIterator___destroy___0=ed=c.Va;e._emscripten_bind_TextlineOrder___destroy___0=fd=c.Wa;e._emscripten_bind_ETEXT_DESC___destroy___0=gd=c.Xa;e._emscripten_bind_PageIterator_Begin_0=hd=c.Ya;e._emscripten_bind_PageIterator_RestartParagraph_0=jd=c.Za;e._emscripten_bind_PageIterator_IsWithinFirstTextlineOfParagraph_0=kd=c._a;e._emscripten_bind_PageIterator_RestartRow_0=ld=c.$a;e._emscripten_bind_PageIterator_Next_1=md=c.ab;e._emscripten_bind_PageIterator_IsAtBeginningOf_1=
nd=c.bb;e._emscripten_bind_PageIterator_IsAtFinalElement_2=od=c.cb;e._emscripten_bind_PageIterator_Cmp_1=pd=c.db;e._emscripten_bind_PageIterator_SetBoundingBoxComponents_2=qd=c.eb;e._emscripten_bind_PageIterator_BoundingBox_5=rd=c.fb;e._emscripten_bind_PageIterator_BoundingBox_6=sd=c.gb;e._emscripten_bind_PageIterator_BoundingBoxInternal_5=td=c.hb;e._emscripten_bind_PageIterator_Empty_1=ud=c.ib;e._emscripten_bind_PageIterator_BlockType_0=vd=c.jb;e._emscripten_bind_PageIterator_BlockPolygon_0=wd=c.kb;
e._emscripten_bind_PageIterator_GetBinaryImage_1=xd=c.lb;e._emscripten_bind_PageIterator_GetImage_5=yd=c.mb;e._emscripten_bind_PageIterator_Baseline_5=zd=c.nb;e._emscripten_bind_PageIterator_Orientation_4=Ad=c.ob;e._emscripten_bind_PageIterator_ParagraphInfo_4=Bd=c.pb;e._emscripten_bind_PageIterator___destroy___0=Cd=c.qb;e._emscripten_bind_WritingDirection___destroy___0=Dd=c.rb;e._emscripten_bind_WordChoiceIterator_WordChoiceIterator_1=Ed=c.sb;e._emscripten_bind_WordChoiceIterator_Next_0=Fd=c.tb;
e._emscripten_bind_WordChoiceIterator_GetUTF8Text_0=Gd=c.ub;e._emscripten_bind_WordChoiceIterator_Confidence_0=Hd=c.vb;e._emscripten_bind_WordChoiceIterator___destroy___0=Id=c.wb;e._emscripten_bind_Box_get_x_0=Jd=c.xb;e._emscripten_bind_Box_get_y_0=Kd=c.yb;e._emscripten_bind_Box_get_w_0=Ld=c.zb;e._emscripten_bind_Box_get_h_0=Md=c.Ab;e._emscripten_bind_Box_get_refcount_0=Nd=c.Bb;e._emscripten_bind_Box___destroy___0=Od=c.Cb;e._emscripten_bind_TessPDFRenderer_TessPDFRenderer_3=Pd=c.Db;e._emscripten_bind_TessPDFRenderer_BeginDocument_1=
Qd=c.Eb;e._emscripten_bind_TessPDFRenderer_AddImage_1=Rd=c.Fb;e._emscripten_bind_TessPDFRenderer_EndDocument_0=Sd=c.Gb;e._emscripten_bind_TessPDFRenderer_happy_0=Td=c.Hb;e._emscripten_bind_TessPDFRenderer_file_extension_0=Ud=c.Ib;e._emscripten_bind_TessPDFRenderer_title_0=Vd=c.Jb;e._emscripten_bind_TessPDFRenderer_imagenum_0=Wd=c.Kb;e._emscripten_bind_TessPDFRenderer___destroy___0=Xd=c.Lb;e._emscripten_bind_PixaPtr___destroy___0=Yd=c.Mb;e._emscripten_bind_FloatPtr___destroy___0=Zd=c.Nb;e._emscripten_bind_ChoiceIterator_ChoiceIterator_1=
$d=c.Ob;e._emscripten_bind_ChoiceIterator_Next_0=ae=c.Pb;e._emscripten_bind_ChoiceIterator_GetUTF8Text_0=be=c.Qb;e._emscripten_bind_ChoiceIterator_Confidence_0=ce=c.Rb;e._emscripten_bind_ChoiceIterator___destroy___0=de=c.Sb;e._emscripten_bind_PixPtr___destroy___0=ee=c.Tb;e._emscripten_bind_UNICHARSET_get_script_from_script_id_1=fe=c.Ub;e._emscripten_bind_UNICHARSET_get_script_id_from_name_1=ge=c.Vb;e._emscripten_bind_UNICHARSET_get_script_table_size_0=he=c.Wb;e._emscripten_bind_UNICHARSET___destroy___0=
ie=c.Xb;e._emscripten_bind_IntPtr___destroy___0=je=c.Yb;e._emscripten_bind_Orientation___destroy___0=ke=c.Zb;e._emscripten_bind_OSBestResult_get_orientation_id_0=le=c._b;e._emscripten_bind_OSBestResult_get_script_id_0=me=c.$b;e._emscripten_bind_OSBestResult_get_sconfidence_0=ne=c.ac;e._emscripten_bind_OSBestResult_get_oconfidence_0=oe=c.bc;e._emscripten_bind_OSBestResult___destroy___0=pe=c.cc;e._emscripten_bind_Boxa_get_n_0=qe=c.dc;e._emscripten_bind_Boxa_get_nalloc_0=re=c.ec;e._emscripten_bind_Boxa_get_refcount_0=
se=c.fc;e._emscripten_bind_Boxa_get_box_0=te=c.gc;e._emscripten_bind_Boxa___destroy___0=ue=c.hc;e._emscripten_bind_PixColormap_get_array_0=ve=c.ic;e._emscripten_bind_PixColormap_get_depth_0=we=c.jc;e._emscripten_bind_PixColormap_get_nalloc_0=xe=c.kc;e._emscripten_bind_PixColormap_get_n_0=ye=c.lc;e._emscripten_bind_PixColormap___destroy___0=ze=c.mc;e._emscripten_bind_Pta_get_n_0=Ae=c.nc;e._emscripten_bind_Pta_get_nalloc_0=Be=c.oc;e._emscripten_bind_Pta_get_refcount_0=Ce=c.pc;e._emscripten_bind_Pta_get_x_0=
De=c.qc;e._emscripten_bind_Pta_get_y_0=Ee=c.rc;e._emscripten_bind_Pta___destroy___0=Fe=c.sc;e._emscripten_bind_Pix_get_w_0=Ge=c.tc;e._emscripten_bind_Pix_get_h_0=He=c.uc;e._emscripten_bind_Pix_get_d_0=Ie=c.vc;e._emscripten_bind_Pix_get_spp_0=Je=c.wc;e._emscripten_bind_Pix_get_wpl_0=Ke=c.xc;e._emscripten_bind_Pix_get_refcount_0=Le=c.yc;e._emscripten_bind_Pix_get_xres_0=Me=c.zc;e._emscripten_bind_Pix_get_yres_0=Ne=c.Ac;e._emscripten_bind_Pix_get_informat_0=Oe=c.Bc;e._emscripten_bind_Pix_get_special_0=
Pe=c.Cc;e._emscripten_bind_Pix_get_text_0=Qe=c.Dc;e._emscripten_bind_Pix_get_colormap_0=Re=c.Ec;e._emscripten_bind_Pix_get_data_0=Se=c.Fc;e._emscripten_bind_Pix___destroy___0=Te=c.Gc;e._emscripten_bind_DoublePtr___destroy___0=Ue=c.Hc;e._emscripten_bind_Dawg___destroy___0=Ve=c.Ic;e._emscripten_bind_BoxPtr___destroy___0=We=c.Jc;e._emscripten_bind_TessBaseAPI_TessBaseAPI_0=Xe=c.Kc;e._emscripten_bind_TessBaseAPI_Version_0=Ye=c.Lc;e._emscripten_bind_TessBaseAPI_SetInputName_1=Ze=c.Mc;e._emscripten_bind_TessBaseAPI_GetInputName_0=
$e=c.Nc;e._emscripten_bind_TessBaseAPI_SetInputImage_1=af=c.Oc;e._emscripten_bind_TessBaseAPI_GetInputImage_0=bf=c.Pc;e._emscripten_bind_TessBaseAPI_GetSourceYResolution_0=cf=c.Qc;e._emscripten_bind_TessBaseAPI_GetDatapath_0=df=c.Rc;e._emscripten_bind_TessBaseAPI_SetOutputName_1=ef=c.Sc;e._emscripten_bind_TessBaseAPI_SetVariable_2=ff=c.Tc;e._emscripten_bind_TessBaseAPI_SetDebugVariable_2=gf=c.Uc;e._emscripten_bind_TessBaseAPI_GetIntVariable_2=hf=c.Vc;e._emscripten_bind_TessBaseAPI_GetBoolVariable_2=
jf=c.Wc;e._emscripten_bind_TessBaseAPI_GetDoubleVariable_2=kf=c.Xc;e._emscripten_bind_TessBaseAPI_GetStringVariable_1=lf=c.Yc;e._emscripten_bind_TessBaseAPI_SaveParameters_1=mf=c.Zc;e._emscripten_bind_TessBaseAPI_RestoreParameters_1=nf=c._c;e._emscripten_bind_TessBaseAPI_Init_2=of=c.$c;e._emscripten_bind_TessBaseAPI_Init_3=pf=c.ad;e._emscripten_bind_TessBaseAPI_Init_4=qf=c.bd;e._emscripten_bind_TessBaseAPI_GetInitLanguagesAsString_0=rf=c.cd;e._emscripten_bind_TessBaseAPI_InitForAnalysePage_0=sf=c.dd;
e._emscripten_bind_TessBaseAPI_ReadConfigFile_1=tf=c.ed;e._emscripten_bind_TessBaseAPI_ReadDebugConfigFile_1=uf=c.fd;e._emscripten_bind_TessBaseAPI_SetPageSegMode_1=vf=c.gd;e._emscripten_bind_TessBaseAPI_GetPageSegMode_0=wf=c.hd;e._emscripten_bind_TessBaseAPI_TesseractRect_7=xf=c.id;e._emscripten_bind_TessBaseAPI_ClearAdaptiveClassifier_0=yf=c.jd;e._emscripten_bind_TessBaseAPI_SetImage_1=zf=c.kd;e._emscripten_bind_TessBaseAPI_SetImage_5=Af=c.ld;e._emscripten_bind_TessBaseAPI_SetImageFile_1=Bf=c.md;
e._emscripten_bind_TessBaseAPI_SetSourceResolution_1=Cf=c.nd;e._emscripten_bind_TessBaseAPI_SetRectangle_4=Df=c.od;e._emscripten_bind_TessBaseAPI_GetThresholdedImage_0=Ef=c.pd;e._emscripten_bind_TessBaseAPI_WriteImage_0=Ff=c.qd;e._emscripten_bind_TessBaseAPI_FindLines_0=Gf=c.rd;e._emscripten_bind_TessBaseAPI_GetGradient_0=Hf=c.sd;e._emscripten_bind_TessBaseAPI_GetRegions_1=If=c.td;e._emscripten_bind_TessBaseAPI_GetTextlines_2=Jf=c.ud;e._emscripten_bind_TessBaseAPI_GetTextlines_5=Kf=c.vd;e._emscripten_bind_TessBaseAPI_GetStrips_2=
Lf=c.wd;e._emscripten_bind_TessBaseAPI_GetWords_1=Mf=c.xd;e._emscripten_bind_TessBaseAPI_GetConnectedComponents_1=Nf=c.yd;e._emscripten_bind_TessBaseAPI_GetComponentImages_4=Of=c.zd;e._emscripten_bind_TessBaseAPI_GetComponentImages_7=Pf=c.Ad;e._emscripten_bind_TessBaseAPI_GetThresholdedImageScaleFactor_0=Qf=c.Bd;e._emscripten_bind_TessBaseAPI_AnalyseLayout_0=Rf=c.Cd;e._emscripten_bind_TessBaseAPI_AnalyseLayout_1=Sf=c.Dd;e._emscripten_bind_TessBaseAPI_Recognize_1=Tf=c.Ed;e._emscripten_bind_TessBaseAPI_ProcessPages_4=
Uf=c.Fd;e._emscripten_bind_TessBaseAPI_ProcessPage_6=Vf=c.Gd;e._emscripten_bind_TessBaseAPI_GetIterator_0=Wf=c.Hd;e._emscripten_bind_TessBaseAPI_GetUTF8Text_0=Xf=c.Id;e._emscripten_bind_TessBaseAPI_GetHOCRText_1=Yf=c.Jd;e._emscripten_bind_TessBaseAPI_GetJSONText_1=Zf=c.Kd;e._emscripten_bind_TessBaseAPI_GetTSVText_1=$f=c.Ld;e._emscripten_bind_TessBaseAPI_GetBoxText_1=ag=c.Md;e._emscripten_bind_TessBaseAPI_GetUNLVText_0=bg=c.Nd;e._emscripten_bind_TessBaseAPI_GetOsdText_1=cg=c.Od;e._emscripten_bind_TessBaseAPI_MeanTextConf_0=
dg=c.Pd;e._emscripten_bind_TessBaseAPI_AllWordConfidences_0=eg=c.Qd;e._emscripten_bind_TessBaseAPI_Clear_0=fg=c.Rd;e._emscripten_bind_TessBaseAPI_End_0=gg=c.Sd;e._emscripten_bind_TessBaseAPI_ClearPersistentCache_0=hg=c.Td;e._emscripten_bind_TessBaseAPI_IsValidWord_1=ig=c.Ud;e._emscripten_bind_TessBaseAPI_IsValidCharacter_1=jg=c.Vd;e._emscripten_bind_TessBaseAPI_DetectOS_1=kg=c.Wd;e._emscripten_bind_TessBaseAPI_GetUnichar_1=lg=c.Xd;e._emscripten_bind_TessBaseAPI_GetDawg_1=mg=c.Yd;e._emscripten_bind_TessBaseAPI_NumDawgs_0=
ng=c.Zd;e._emscripten_bind_TessBaseAPI_oem_0=og=c._d;e._emscripten_bind_TessBaseAPI___destroy___0=pg=c.$d;e._emscripten_bind_OSResults_OSResults_0=qg=c.ae;e._emscripten_bind_OSResults_print_scores_0=rg=c.be;e._emscripten_bind_OSResults_get_best_result_0=sg=c.ce;e._emscripten_bind_OSResults_get_unicharset_0=tg=c.de;e._emscripten_bind_OSResults___destroy___0=ug=c.ee;e._emscripten_bind_Pixa_get_n_0=vg=c.fe;e._emscripten_bind_Pixa_get_nalloc_0=wg=c.ge;e._emscripten_bind_Pixa_get_refcount_0=xg=c.he;e._emscripten_bind_Pixa_get_pix_0=
yg=c.ie;e._emscripten_bind_Pixa_get_boxa_0=zg=c.je;e._emscripten_bind_Pixa___destroy___0=Ag=c.ke;e._emscripten_enum_PageIteratorLevel_RIL_BLOCK=Bg=c.le;e._emscripten_enum_PageIteratorLevel_RIL_PARA=Cg=c.me;e._emscripten_enum_PageIteratorLevel_RIL_TEXTLINE=Dg=c.ne;e._emscripten_enum_PageIteratorLevel_RIL_WORD=Eg=c.oe;e._emscripten_enum_PageIteratorLevel_RIL_SYMBOL=Fg=c.pe;e._emscripten_enum_OcrEngineMode_OEM_TESSERACT_ONLY=Gg=c.qe;e._emscripten_enum_OcrEngineMode_OEM_LSTM_ONLY=Hg=c.re;e._emscripten_enum_OcrEngineMode_OEM_TESSERACT_LSTM_COMBINED=
Ig=c.se;e._emscripten_enum_OcrEngineMode_OEM_DEFAULT=Jg=c.te;e._emscripten_enum_OcrEngineMode_OEM_COUNT=Kg=c.ue;e._emscripten_enum_WritingDirection__WRITING_DIRECTION_LEFT_TO_RIGHT=Lg=c.ve;e._emscripten_enum_WritingDirection__WRITING_DIRECTION_RIGHT_TO_LEFT=Mg=c.we;e._emscripten_enum_WritingDirection__WRITING_DIRECTION_TOP_TO_BOTTOM=Ng=c.xe;e._emscripten_enum_PolyBlockType_PT_UNKNOWN=Og=c.ye;e._emscripten_enum_PolyBlockType_PT_FLOWING_TEXT=Pg=c.ze;e._emscripten_enum_PolyBlockType_PT_HEADING_TEXT=
Qg=c.Ae;e._emscripten_enum_PolyBlockType_PT_PULLOUT_TEXT=Rg=c.Be;e._emscripten_enum_PolyBlockType_PT_EQUATION=Sg=c.Ce;e._emscripten_enum_PolyBlockType_PT_INLINE_EQUATION=Tg=c.De;e._emscripten_enum_PolyBlockType_PT_TABLE=Ug=c.Ee;e._emscripten_enum_PolyBlockType_PT_VERTICAL_TEXT=Vg=c.Fe;e._emscripten_enum_PolyBlockType_PT_CAPTION_TEXT=Wg=c.Ge;e._emscripten_enum_PolyBlockType_PT_FLOWING_IMAGE=Xg=c.He;e._emscripten_enum_PolyBlockType_PT_HEADING_IMAGE=Yg=c.Ie;e._emscripten_enum_PolyBlockType_PT_PULLOUT_IMAGE=
Zg=c.Je;e._emscripten_enum_PolyBlockType_PT_HORZ_LINE=$g=c.Ke;e._emscripten_enum_PolyBlockType_PT_VERT_LINE=ah=c.Le;e._emscripten_enum_PolyBlockType_PT_NOISE=bh=c.Me;e._emscripten_enum_PolyBlockType_PT_COUNT=ch=c.Ne;e._emscripten_enum_StrongScriptDirection_DIR_NEUTRAL=dh=c.Oe;e._emscripten_enum_StrongScriptDirection_DIR_LEFT_TO_RIGHT=eh=c.Pe;e._emscripten_enum_StrongScriptDirection_DIR_RIGHT_TO_LEFT=fh=c.Qe;e._emscripten_enum_StrongScriptDirection_DIR_MIX=gh=c.Re;e._emscripten_enum_ParagraphJustification__JUSTIFICATION_UNKNOWN=
hh=c.Se;e._emscripten_enum_ParagraphJustification__JUSTIFICATION_LEFT=ih=c.Te;e._emscripten_enum_ParagraphJustification__JUSTIFICATION_CENTER=jh=c.Ue;e._emscripten_enum_ParagraphJustification__JUSTIFICATION_RIGHT=kh=c.Ve;e._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_LEFT_TO_RIGHT=lh=c.We;e._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_RIGHT_TO_LEFT=mh=c.Xe;e._emscripten_enum_TextlineOrder__TEXTLINE_ORDER_TOP_TO_BOTTOM=nh=c.Ye;e._emscripten_enum_Orientation__ORIENTATION_PAGE_UP=oh=c.Ze;e._emscripten_enum_Orientation__ORIENTATION_PAGE_RIGHT=
ph=c._e;e._emscripten_enum_Orientation__ORIENTATION_PAGE_DOWN=qh=c.$e;e._emscripten_enum_Orientation__ORIENTATION_PAGE_LEFT=rh=c.af;e._emscripten_enum_PageSegMode_PSM_OSD_ONLY=sh=c.bf;e._emscripten_enum_PageSegMode_PSM_AUTO_OSD=th=c.cf;e._emscripten_enum_PageSegMode_PSM_AUTO_ONLY=uh=c.df;e._emscripten_enum_PageSegMode_PSM_AUTO=vh=c.ef;e._emscripten_enum_PageSegMode_PSM_SINGLE_COLUMN=wh=c.ff;e._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK_VERT_TEXT=xh=c.gf;e._emscripten_enum_PageSegMode_PSM_SINGLE_BLOCK=
yh=c.hf;e._emscripten_enum_PageSegMode_PSM_SINGLE_LINE=zh=c.jf;e._emscripten_enum_PageSegMode_PSM_SINGLE_WORD=Ah=c.kf;e._emscripten_enum_PageSegMode_PSM_CIRCLE_WORD=Bh=c.lf;e._emscripten_enum_PageSegMode_PSM_SINGLE_CHAR=Ch=c.mf;e._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT=Dh=c.nf;e._emscripten_enum_PageSegMode_PSM_SPARSE_TEXT_OSD=Eh=c.of;e._emscripten_enum_PageSegMode_PSM_RAW_LINE=Fh=c.pf;e._emscripten_enum_PageSegMode_PSM_COUNT=Gh=c.qf;e._pixDestroy=c.rf;e._ptaDestroy=c.sf;e._boxaDestroy=c.tf;
e._pixaDestroy=c.uf;e._pixReadMem=c.vf;e._free=Hh=c.wf;e._malloc=Ih=c.xf;e._pixReadHeaderMem=c.yf;kb=c.zf;Jh=c.Af;Kh=c.Bf;Lh=c.Cf;return Zh}var b={a:Xh};if(e.instantiateWasm)return new Promise(c=>{e.instantiateWasm(b,(d,f)=>{c(a(d,f))})});xa??=e.locateFile?e.locateFile("tesseract-core-lstm.wasm",fa):fa+"tesseract-core-lstm.wasm";return a((await Aa(b)).instance)}());Yh();function D(){}D.prototype=Object.create(D.prototype);D.prototype.constructor=D;D.prototype.If=D;D.Jf={};e.WrapperObject=D;
function $h(a){return(a||D).Jf}e.getCache=$h;function E(a,b){var c=$h(b),d=c[a];if(d)return d;d=Object.create((b||D).prototype);d.Df=a;return c[a]=d}e.wrapPointer=E;e.castObject=function(a,b){return E(a.Df,b)};e.NULL=E(0);e.destroy=function(a){if(!a.__destroy__)throw"Error: Cannot destroy object. (Did you create it yourself?)";a.__destroy__();delete $h(a.If)[a.Df]};e.compare=function(a,b){return a.Df===b.Df};e.getPointer=function(a){return a.Df};e.getClass=function(a){return a.If};
var ai=0,bi=0,ci=0,di=[],ei=0;function F(){if(ei){for(var a=0;a<di.length;a++)e._free(di[a]);di.length=0;e._free(ai);ai=0;bi+=ei;ei=0}ai||(bi+=128,(ai=e._malloc(bi))||r());ci=0}
function G(a){if("string"===typeof a){a=db(a);var b=g;ai||r();b=a.length*b.BYTES_PER_ELEMENT;b=b+7&-8;if(ci+b>=bi){0<b||r();ei+=b;var c=e._malloc(b);di.push(c)}else c=ai+ci,ci+=b;b=c;c=g;var d=b;switch(c.BYTES_PER_ELEMENT){case 2:d>>=1;break;case 4:d>>=2;break;case 8:d>>=3}for(var f=0;f<a.length;f++)c[d+f]=a[f];return b}return a}function fi(){throw"cannot construct a ParagraphJustification, no constructor in IDL";}fi.prototype=Object.create(D.prototype);fi.prototype.constructor=fi;
fi.prototype.If=fi;fi.Jf={};e.ParagraphJustification=fi;fi.prototype.__destroy__=function(){ec(this.Df)};function gi(){throw"cannot construct a BoolPtr, no constructor in IDL";}gi.prototype=Object.create(D.prototype);gi.prototype.constructor=gi;gi.prototype.If=gi;gi.Jf={};e.BoolPtr=gi;gi.prototype.__destroy__=function(){fc(this.Df)};function H(){throw"cannot construct a TessResultRenderer, no constructor in IDL";}H.prototype=Object.create(D.prototype);H.prototype.constructor=H;H.prototype.If=H;
H.Jf={};e.TessResultRenderer=H;H.prototype.BeginDocument=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);return!!gc(b,a)};H.prototype.AddImage=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!hc(b,a)};H.prototype.EndDocument=function(){return!!ic(this.Df)};H.prototype.happy=function(){return!!jc(this.Df)};H.prototype.file_extension=function(){return w(kc(this.Df))};H.prototype.title=H.prototype.title=function(){return w(lc(this.Df))};H.prototype.imagenum=function(){return mc(this.Df)};
H.prototype.__destroy__=function(){nc(this.Df)};function hi(){throw"cannot construct a LongStarPtr, no constructor in IDL";}hi.prototype=Object.create(D.prototype);hi.prototype.constructor=hi;hi.prototype.If=hi;hi.Jf={};e.LongStarPtr=hi;hi.prototype.__destroy__=function(){oc(this.Df)};function ii(){throw"cannot construct a VoidPtr, no constructor in IDL";}ii.prototype=Object.create(D.prototype);ii.prototype.constructor=ii;ii.prototype.If=ii;ii.Jf={};e.VoidPtr=ii;ii.prototype.__destroy__=function(){pc(this.Df)};
function I(a){a&&"object"===typeof a&&(a=a.Df);this.Df=qc(a);$h(I)[this.Df]=this}I.prototype=Object.create(D.prototype);I.prototype.constructor=I;I.prototype.If=I;I.Jf={};e.ResultIterator=I;I.prototype.Begin=function(){rc(this.Df)};I.prototype.RestartParagraph=function(){sc(this.Df)};I.prototype.IsWithinFirstTextlineOfParagraph=function(){return!!tc(this.Df)};I.prototype.RestartRow=function(){uc(this.Df)};I.prototype.Next=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!vc(b,a)};
I.prototype.IsAtBeginningOf=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!wc(b,a)};I.prototype.IsAtFinalElement=function(a,b){var c=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);return!!xc(c,a,b)};I.prototype.Cmp=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return yc(b,a)};I.prototype.SetBoundingBoxComponents=function(a,b){var c=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);zc(c,a,b)};
I.prototype.BoundingBox=function(a,b,c,d,f,h){var k=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);h&&"object"===typeof h&&(h=h.Df);return void 0===h?!!Ac(k,a,b,c,d,f):!!Bc(k,a,b,c,d,f,h)};
I.prototype.BoundingBoxInternal=function(a,b,c,d,f){var h=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);return!!Cc(h,a,b,c,d,f)};I.prototype.Empty=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!Dc(b,a)};I.prototype.BlockType=function(){return Ec(this.Df)};I.prototype.BlockPolygon=function(){return E(Fc(this.Df),J)};
I.prototype.GetBinaryImage=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return E(Gc(b,a),L)};I.prototype.GetImage=function(a,b,c,d,f){var h=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);return E(Hc(h,a,b,c,d,f),L)};
I.prototype.Baseline=function(a,b,c,d,f){var h=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);return!!Ic(h,a,b,c,d,f)};I.prototype.RowAttributes=function(a,b,c){var d=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);return!!Jc(d,a,b,c)};
I.prototype.Orientation=function(a,b,c,d){var f=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);Kc(f,a,b,c,d)};I.prototype.ParagraphInfo=function(a,b,c,d){var f=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);Lc(f,a,b,c,d)};I.prototype.ParagraphIsLtr=function(){return!!Mc(this.Df)};
I.prototype.GetUTF8Text=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return w(Nc(b,a))};I.prototype.SetLineSeparator=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);Oc(b,a)};I.prototype.SetParagraphSeparator=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);Pc(b,a)};I.prototype.Confidence=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return Qc(b,a)};
I.prototype.WordFontAttributes=function(a,b,c,d,f,h,k,m){var u=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);h&&"object"===typeof h&&(h=h.Df);k&&"object"===typeof k&&(k=k.Df);m&&"object"===typeof m&&(m=m.Df);return w(Rc(u,a,b,c,d,f,h,k,m))};I.prototype.WordRecognitionLanguage=function(){return w(Sc(this.Df))};I.prototype.WordDirection=function(){return Tc(this.Df)};
I.prototype.WordIsFromDictionary=function(){return!!Uc(this.Df)};I.prototype.WordIsNumeric=function(){return!!Vc(this.Df)};I.prototype.HasBlamerInfo=function(){return!!Wc(this.Df)};I.prototype.HasTruthString=function(){return!!Xc(this.Df)};I.prototype.EquivalentToTruth=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);return!!Yc(b,a)};I.prototype.WordTruthUTF8Text=function(){return w(Zc(this.Df))};I.prototype.WordNormedUTF8Text=function(){return w($c(this.Df))};
I.prototype.WordLattice=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return w(ad(b,a))};I.prototype.SymbolIsSuperscript=function(){return!!bd(this.Df)};I.prototype.SymbolIsSubscript=function(){return!!cd(this.Df)};I.prototype.SymbolIsDropcap=function(){return!!dd(this.Df)};I.prototype.__destroy__=function(){ed(this.Df)};function ji(){throw"cannot construct a TextlineOrder, no constructor in IDL";}ji.prototype=Object.create(D.prototype);ji.prototype.constructor=ji;ji.prototype.If=ji;
ji.Jf={};e.TextlineOrder=ji;ji.prototype.__destroy__=function(){fd(this.Df)};function ki(){throw"cannot construct a ETEXT_DESC, no constructor in IDL";}ki.prototype=Object.create(D.prototype);ki.prototype.constructor=ki;ki.prototype.If=ki;ki.Jf={};e.ETEXT_DESC=ki;ki.prototype.__destroy__=function(){gd(this.Df)};function M(){throw"cannot construct a PageIterator, no constructor in IDL";}M.prototype=Object.create(D.prototype);M.prototype.constructor=M;M.prototype.If=M;M.Jf={};e.PageIterator=M;
M.prototype.Begin=function(){hd(this.Df)};M.prototype.RestartParagraph=function(){jd(this.Df)};M.prototype.IsWithinFirstTextlineOfParagraph=function(){return!!kd(this.Df)};M.prototype.RestartRow=function(){ld(this.Df)};M.prototype.Next=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!md(b,a)};M.prototype.IsAtBeginningOf=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!nd(b,a)};
M.prototype.IsAtFinalElement=function(a,b){var c=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);return!!od(c,a,b)};M.prototype.Cmp=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return pd(b,a)};M.prototype.SetBoundingBoxComponents=function(a,b){var c=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);qd(c,a,b)};
M.prototype.BoundingBox=function(a,b,c,d,f,h){var k=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);h&&"object"===typeof h&&(h=h.Df);return void 0===h?!!rd(k,a,b,c,d,f):!!sd(k,a,b,c,d,f,h)};
M.prototype.BoundingBoxInternal=function(a,b,c,d,f){var h=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);return!!td(h,a,b,c,d,f)};M.prototype.Empty=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!ud(b,a)};M.prototype.BlockType=function(){return vd(this.Df)};M.prototype.BlockPolygon=function(){return E(wd(this.Df),J)};
M.prototype.GetBinaryImage=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return E(xd(b,a),L)};M.prototype.GetImage=function(a,b,c,d,f){var h=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);return E(yd(h,a,b,c,d,f),L)};
M.prototype.Baseline=function(a,b,c,d,f){var h=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);return!!zd(h,a,b,c,d,f)};M.prototype.Orientation=function(a,b,c,d){var f=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);Ad(f,a,b,c,d)};
M.prototype.ParagraphInfo=function(a,b,c,d){var f=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);Bd(f,a,b,c,d)};M.prototype.__destroy__=function(){Cd(this.Df)};function mi(){throw"cannot construct a WritingDirection, no constructor in IDL";}mi.prototype=Object.create(D.prototype);mi.prototype.constructor=mi;mi.prototype.If=mi;mi.Jf={};e.WritingDirection=mi;mi.prototype.__destroy__=function(){Dd(this.Df)};
function ni(a){a&&"object"===typeof a&&(a=a.Df);this.Df=Ed(a);$h(ni)[this.Df]=this}ni.prototype=Object.create(D.prototype);ni.prototype.constructor=ni;ni.prototype.If=ni;ni.Jf={};e.WordChoiceIterator=ni;ni.prototype.Next=function(){return!!Fd(this.Df)};ni.prototype.GetUTF8Text=function(){return w(Gd(this.Df))};ni.prototype.Confidence=function(){return Hd(this.Df)};ni.prototype.__destroy__=function(){Id(this.Df)};function N(){throw"cannot construct a Box, no constructor in IDL";}N.prototype=Object.create(D.prototype);
N.prototype.constructor=N;N.prototype.If=N;N.Jf={};e.Box=N;N.prototype.get_x=N.prototype.og=function(){return Jd(this.Df)};Object.defineProperty(N.prototype,"x",{get:N.prototype.og});N.prototype.get_y=N.prototype.pg=function(){return Kd(this.Df)};Object.defineProperty(N.prototype,"y",{get:N.prototype.pg});N.prototype.get_w=N.prototype.ng=function(){return Ld(this.Df)};Object.defineProperty(N.prototype,"w",{get:N.prototype.ng});N.prototype.get_h=N.prototype.mg=function(){return Md(this.Df)};
Object.defineProperty(N.prototype,"h",{get:N.prototype.mg});N.prototype.get_refcount=N.prototype.Vf=function(){return Nd(this.Df)};Object.defineProperty(N.prototype,"refcount",{get:N.prototype.Vf});N.prototype.__destroy__=function(){Od(this.Df)};function O(a,b,c){F();a=a&&"object"===typeof a?a.Df:G(a);b=b&&"object"===typeof b?b.Df:G(b);c&&"object"===typeof c&&(c=c.Df);this.Df=Pd(a,b,c);$h(O)[this.Df]=this}O.prototype=Object.create(D.prototype);O.prototype.constructor=O;O.prototype.If=O;O.Jf={};
e.TessPDFRenderer=O;O.prototype.BeginDocument=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);return!!Qd(b,a)};O.prototype.AddImage=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!Rd(b,a)};O.prototype.EndDocument=function(){return!!Sd(this.Df)};O.prototype.happy=function(){return!!Td(this.Df)};O.prototype.file_extension=function(){return w(Ud(this.Df))};O.prototype.title=O.prototype.title=function(){return w(Vd(this.Df))};O.prototype.imagenum=function(){return Wd(this.Df)};
O.prototype.__destroy__=function(){Xd(this.Df)};function oi(){throw"cannot construct a PixaPtr, no constructor in IDL";}oi.prototype=Object.create(D.prototype);oi.prototype.constructor=oi;oi.prototype.If=oi;oi.Jf={};e.PixaPtr=oi;oi.prototype.__destroy__=function(){Yd(this.Df)};function pi(){throw"cannot construct a FloatPtr, no constructor in IDL";}pi.prototype=Object.create(D.prototype);pi.prototype.constructor=pi;pi.prototype.If=pi;pi.Jf={};e.FloatPtr=pi;pi.prototype.__destroy__=function(){Zd(this.Df)};
function qi(a){a&&"object"===typeof a&&(a=a.Df);this.Df=$d(a);$h(qi)[this.Df]=this}qi.prototype=Object.create(D.prototype);qi.prototype.constructor=qi;qi.prototype.If=qi;qi.Jf={};e.ChoiceIterator=qi;qi.prototype.Next=function(){return!!ae(this.Df)};qi.prototype.GetUTF8Text=function(){return w(be(this.Df))};qi.prototype.Confidence=function(){return ce(this.Df)};qi.prototype.__destroy__=function(){de(this.Df)};function ri(){throw"cannot construct a PixPtr, no constructor in IDL";}ri.prototype=Object.create(D.prototype);
ri.prototype.constructor=ri;ri.prototype.If=ri;ri.Jf={};e.PixPtr=ri;ri.prototype.__destroy__=function(){ee(this.Df)};function si(){throw"cannot construct a UNICHARSET, no constructor in IDL";}si.prototype=Object.create(D.prototype);si.prototype.constructor=si;si.prototype.If=si;si.Jf={};e.UNICHARSET=si;si.prototype.get_script_from_script_id=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return w(fe(b,a))};
si.prototype.get_script_id_from_name=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);return ge(b,a)};si.prototype.get_script_table_size=function(){return he(this.Df)};si.prototype.__destroy__=function(){ie(this.Df)};function ti(){throw"cannot construct a IntPtr, no constructor in IDL";}ti.prototype=Object.create(D.prototype);ti.prototype.constructor=ti;ti.prototype.If=ti;ti.Jf={};e.IntPtr=ti;ti.prototype.__destroy__=function(){je(this.Df)};
function ui(){throw"cannot construct a Orientation, no constructor in IDL";}ui.prototype=Object.create(D.prototype);ui.prototype.constructor=ui;ui.prototype.If=ui;ui.Jf={};e.Orientation=ui;ui.prototype.__destroy__=function(){ke(this.Df)};function P(){throw"cannot construct a OSBestResult, no constructor in IDL";}P.prototype=Object.create(D.prototype);P.prototype.constructor=P;P.prototype.If=P;P.Jf={};e.OSBestResult=P;P.prototype.get_orientation_id=P.prototype.eh=function(){return le(this.Df)};
Object.defineProperty(P.prototype,"orientation_id",{get:P.prototype.eh});P.prototype.get_script_id=P.prototype.hh=function(){return me(this.Df)};Object.defineProperty(P.prototype,"script_id",{get:P.prototype.hh});P.prototype.get_sconfidence=P.prototype.gh=function(){return ne(this.Df)};Object.defineProperty(P.prototype,"sconfidence",{get:P.prototype.gh});P.prototype.get_oconfidence=P.prototype.dh=function(){return oe(this.Df)};Object.defineProperty(P.prototype,"oconfidence",{get:P.prototype.dh});
P.prototype.__destroy__=function(){pe(this.Df)};function Q(){throw"cannot construct a Boxa, no constructor in IDL";}Q.prototype=Object.create(D.prototype);Q.prototype.constructor=Q;Q.prototype.If=Q;Q.Jf={};e.Boxa=Q;Q.prototype.get_n=Q.prototype.Zf=function(){return qe(this.Df)};Object.defineProperty(Q.prototype,"n",{get:Q.prototype.Zf});Q.prototype.get_nalloc=Q.prototype.$f=function(){return re(this.Df)};Object.defineProperty(Q.prototype,"nalloc",{get:Q.prototype.$f});
Q.prototype.get_refcount=Q.prototype.Vf=function(){return se(this.Df)};Object.defineProperty(Q.prototype,"refcount",{get:Q.prototype.Vf});Q.prototype.get_box=Q.prototype.Wg=function(){return E(te(this.Df),vi)};Object.defineProperty(Q.prototype,"box",{get:Q.prototype.Wg});Q.prototype.__destroy__=function(){ue(this.Df)};function R(){throw"cannot construct a PixColormap, no constructor in IDL";}R.prototype=Object.create(D.prototype);R.prototype.constructor=R;R.prototype.If=R;R.Jf={};e.PixColormap=R;
R.prototype.get_array=R.prototype.Ug=function(){return ve(this.Df)};Object.defineProperty(R.prototype,"array",{get:R.prototype.Ug});R.prototype.get_depth=R.prototype.ah=function(){return we(this.Df)};Object.defineProperty(R.prototype,"depth",{get:R.prototype.ah});R.prototype.get_nalloc=R.prototype.$f=function(){return xe(this.Df)};Object.defineProperty(R.prototype,"nalloc",{get:R.prototype.$f});R.prototype.get_n=R.prototype.Zf=function(){return ye(this.Df)};Object.defineProperty(R.prototype,"n",{get:R.prototype.Zf});
R.prototype.__destroy__=function(){ze(this.Df)};function J(){throw"cannot construct a Pta, no constructor in IDL";}J.prototype=Object.create(D.prototype);J.prototype.constructor=J;J.prototype.If=J;J.Jf={};e.Pta=J;J.prototype.get_n=J.prototype.Zf=function(){return Ae(this.Df)};Object.defineProperty(J.prototype,"n",{get:J.prototype.Zf});J.prototype.get_nalloc=J.prototype.$f=function(){return Be(this.Df)};Object.defineProperty(J.prototype,"nalloc",{get:J.prototype.$f});
J.prototype.get_refcount=J.prototype.Vf=function(){return Ce(this.Df)};Object.defineProperty(J.prototype,"refcount",{get:J.prototype.Vf});J.prototype.get_x=J.prototype.og=function(){return E(De(this.Df),pi)};Object.defineProperty(J.prototype,"x",{get:J.prototype.og});J.prototype.get_y=J.prototype.pg=function(){return E(Ee(this.Df),pi)};Object.defineProperty(J.prototype,"y",{get:J.prototype.pg});J.prototype.__destroy__=function(){Fe(this.Df)};
function L(){throw"cannot construct a Pix, no constructor in IDL";}L.prototype=Object.create(D.prototype);L.prototype.constructor=L;L.prototype.If=L;L.Jf={};e.Pix=L;L.prototype.get_w=L.prototype.ng=function(){return Ge(this.Df)};Object.defineProperty(L.prototype,"w",{get:L.prototype.ng});L.prototype.get_h=L.prototype.mg=function(){return He(this.Df)};Object.defineProperty(L.prototype,"h",{get:L.prototype.mg});L.prototype.get_d=L.prototype.Zg=function(){return Ie(this.Df)};
Object.defineProperty(L.prototype,"d",{get:L.prototype.Zg});L.prototype.get_spp=L.prototype.jh=function(){return Je(this.Df)};Object.defineProperty(L.prototype,"spp",{get:L.prototype.jh});L.prototype.get_wpl=L.prototype.mh=function(){return Ke(this.Df)};Object.defineProperty(L.prototype,"wpl",{get:L.prototype.mh});L.prototype.get_refcount=L.prototype.Vf=function(){return Le(this.Df)};Object.defineProperty(L.prototype,"refcount",{get:L.prototype.Vf});L.prototype.get_xres=L.prototype.nh=function(){return Me(this.Df)};
Object.defineProperty(L.prototype,"xres",{get:L.prototype.nh});L.prototype.get_yres=L.prototype.oh=function(){return Ne(this.Df)};Object.defineProperty(L.prototype,"yres",{get:L.prototype.oh});L.prototype.get_informat=L.prototype.bh=function(){return Oe(this.Df)};Object.defineProperty(L.prototype,"informat",{get:L.prototype.bh});L.prototype.get_special=L.prototype.ih=function(){return Pe(this.Df)};Object.defineProperty(L.prototype,"special",{get:L.prototype.ih});
L.prototype.get_text=L.prototype.kh=function(){return w(Qe(this.Df))};Object.defineProperty(L.prototype,"text",{get:L.prototype.kh});L.prototype.get_colormap=L.prototype.Yg=function(){return E(Re(this.Df),R)};Object.defineProperty(L.prototype,"colormap",{get:L.prototype.Yg});L.prototype.get_data=L.prototype.$g=function(){return Se(this.Df)};Object.defineProperty(L.prototype,"data",{get:L.prototype.$g});L.prototype.__destroy__=function(){Te(this.Df)};
function wi(){throw"cannot construct a DoublePtr, no constructor in IDL";}wi.prototype=Object.create(D.prototype);wi.prototype.constructor=wi;wi.prototype.If=wi;wi.Jf={};e.DoublePtr=wi;wi.prototype.__destroy__=function(){Ue(this.Df)};function xi(){throw"cannot construct a Dawg, no constructor in IDL";}xi.prototype=Object.create(D.prototype);xi.prototype.constructor=xi;xi.prototype.If=xi;xi.Jf={};e.Dawg=xi;xi.prototype.__destroy__=function(){Ve(this.Df)};
function vi(){throw"cannot construct a BoxPtr, no constructor in IDL";}vi.prototype=Object.create(D.prototype);vi.prototype.constructor=vi;vi.prototype.If=vi;vi.Jf={};e.BoxPtr=vi;vi.prototype.__destroy__=function(){We(this.Df)};function S(){this.Df=Xe();$h(S)[this.Df]=this}S.prototype=Object.create(D.prototype);S.prototype.constructor=S;S.prototype.If=S;S.Jf={};e.TessBaseAPI=S;S.prototype.Version=function(){return w(Ye(this.Df))};
S.prototype.SetInputName=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);Ze(b,a)};S.prototype.GetInputName=function(){return w($e(this.Df))};S.prototype.SetInputImage=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);af(b,a)};S.prototype.GetInputImage=function(){return E(bf(this.Df),L)};S.prototype.GetSourceYResolution=function(){return cf(this.Df)};S.prototype.GetDatapath=function(){return w(df(this.Df))};
S.prototype.SetOutputName=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);ef(b,a)};S.prototype.SetVariable=S.prototype.SetVariable=function(a,b){var c=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);b=b&&"object"===typeof b?b.Df:G(b);return!!ff(c,a,b)};S.prototype.SetDebugVariable=function(a,b){var c=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);b=b&&"object"===typeof b?b.Df:G(b);return!!gf(c,a,b)};
S.prototype.GetIntVariable=function(a,b){var c=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);b&&"object"===typeof b&&(b=b.Df);return!!hf(c,a,b)};S.prototype.GetBoolVariable=function(a,b){var c=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);b&&"object"===typeof b&&(b=b.Df);return!!jf(c,a,b)};S.prototype.GetDoubleVariable=function(a,b){var c=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);b&&"object"===typeof b&&(b=b.Df);return!!kf(c,a,b)};
S.prototype.GetStringVariable=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);return w(lf(b,a))};S.prototype.Init=function(a,b,c,d){void 0===c&&void 0!==d&&(c=3);var f=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);b=b&&"object"===typeof b?b.Df:G(b);d=d&&"object"===typeof d?d.Df:G(d);c&&"object"===typeof c&&(c=c.Df);return void 0===c&&void 0!==d?qf(f,a,b,3,d):void 0===c?of(f,a,b):void 0===d?pf(f,a,b,c):qf(f,a,b,c,d)};S.prototype.GetInitLanguagesAsString=function(){return w(rf(this.Df))};
S.prototype.InitForAnalysePage=function(){sf(this.Df)};S.prototype.SaveParameters=function(){mf(this.Df)};S.prototype.RestoreParameters=function(){nf(this.Df)};S.prototype.ReadConfigFile=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);tf(b,a)};S.prototype.ReadDebugConfigFile=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);uf(b,a)};S.prototype.SetPageSegMode=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);vf(b,a)};S.prototype.GetPageSegMode=function(){return wf(this.Df)};
S.prototype.TesseractRect=function(a,b,c,d,f,h,k){var m=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);h&&"object"===typeof h&&(h=h.Df);k&&"object"===typeof k&&(k=k.Df);return w(xf(m,a,b,c,d,f,h,k))};S.prototype.ClearAdaptiveClassifier=function(){yf(this.Df)};
S.prototype.SetImage=function(a,b,c,d,f,h=1,k=0){var m=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);void 0===b||null===b?zf(m,a,h,k):Af(m,a,b,c,d,f,h,k)};S.prototype.SetImageFile=function(a=1,b=0){return Bf(this.Df,a,b)};S.prototype.SetSourceResolution=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);Cf(b,a)};
S.prototype.SetRectangle=function(a,b,c,d){var f=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);Df(f,a,b,c,d)};S.prototype.GetThresholdedImage=function(){return E(Ef(this.Df),L)};S.prototype.WriteImage=function(a){Ff(this.Df,a)};S.prototype.GetRegions=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return E(If(b,a),Q)};
S.prototype.GetTextlines=function(a,b,c,d,f){var h=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);return void 0===c?E(Jf(h,a,b),Q):void 0===d?E(_emscripten_bind_TessBaseAPI_GetTextlines_3(h,a,b,c),Q):void 0===f?E(_emscripten_bind_TessBaseAPI_GetTextlines_4(h,a,b,c,d),Q):E(Kf(h,a,b,c,d,f),Q)};
S.prototype.GetStrips=function(a,b){var c=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);return E(Lf(c,a,b),Q)};S.prototype.GetWords=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return E(Mf(b,a),Q)};S.prototype.GetConnectedComponents=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return E(Nf(b,a),Q)};
S.prototype.GetComponentImages=function(a,b,c,d,f,h,k){var m=this.Df;a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);f&&"object"===typeof f&&(f=f.Df);h&&"object"===typeof h&&(h=h.Df);k&&"object"===typeof k&&(k=k.Df);return void 0===f?E(Of(m,a,b,c,d),Q):void 0===h?E(_emscripten_bind_TessBaseAPI_GetComponentImages_5(m,a,b,c,d,f),Q):void 0===k?E(_emscripten_bind_TessBaseAPI_GetComponentImages_6(m,a,b,c,d,f,h),Q):E(Pf(m,
a,b,c,d,f,h,k),Q)};S.prototype.GetThresholdedImageScaleFactor=function(){return Qf(this.Df)};S.prototype.AnalyseLayout=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return void 0===a?E(Rf(b),M):E(Sf(b,a),M)};S.prototype.Recognize=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return Tf(b,a)};S.prototype.FindLines=function(){return Gf(this.Df)};S.prototype.GetGradient=function(){return Hf(this.Df)};
S.prototype.ProcessPages=function(a,b,c,d){var f=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);b=b&&"object"===typeof b?b.Df:G(b);c&&"object"===typeof c&&(c=c.Df);d&&"object"===typeof d&&(d=d.Df);return!!Uf(f,a,b,c,d)};
S.prototype.ProcessPage=function(a,b,c,d,f,h){var k=this.Df;F();a&&"object"===typeof a&&(a=a.Df);b&&"object"===typeof b&&(b=b.Df);c=c&&"object"===typeof c?c.Df:G(c);d=d&&"object"===typeof d?d.Df:G(d);f&&"object"===typeof f&&(f=f.Df);h&&"object"===typeof h&&(h=h.Df);return!!Vf(k,a,b,c,d,f,h)};S.prototype.GetIterator=function(){return E(Wf(this.Df),I)};S.prototype.GetUTF8Text=function(){var a=Xf(this.Df),b=a?v(l,a):"";Hh(a);return b};
S.prototype.GetHOCRText=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);b=(a=Yf(b,a))?v(l,a):"";Hh(a);return b};S.prototype.GetTSVText=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);b=(a=$f(b,a))?v(l,a):"";Hh(a);return b};S.prototype.GetJSONText=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);b=(a=Zf(b,a))?v(l,a):"";Hh(a);return b};S.prototype.GetBoxText=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);b=(a=ag(b,a))?v(l,a):"";Hh(a);return b};
S.prototype.GetUNLVText=function(){var a=bg(this.Df),b=a?v(l,a):"";Hh(a);return b};S.prototype.GetOsdText=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);b=(a=cg(b,a))?v(l,a):"";Hh(a);return b};S.prototype.MeanTextConf=function(){return dg(this.Df)};S.prototype.AllWordConfidences=function(){return E(eg(this.Df),ti)};
S.prototype.AdaptToWordStr=function(a,b){var c=this.Df;F();a&&"object"===typeof a&&(a=a.Df);b=b&&"object"===typeof b?b.Df:G(b);return!!_emscripten_bind_TessBaseAPI_AdaptToWordStr_2(c,a,b)};S.prototype.Clear=function(){fg(this.Df)};S.prototype.End=function(){gg(this.Df)};S.prototype.ClearPersistentCache=function(){hg(this.Df)};S.prototype.IsValidWord=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);return ig(b,a)};
S.prototype.IsValidCharacter=function(a){var b=this.Df;F();a=a&&"object"===typeof a?a.Df:G(a);return!!jg(b,a)};S.prototype.DetectOS=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return!!kg(b,a)};S.prototype.GetUnichar=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return w(lg(b,a))};S.prototype.GetDawg=function(a){var b=this.Df;a&&"object"===typeof a&&(a=a.Df);return E(mg(b,a),xi)};S.prototype.NumDawgs=function(){return ng(this.Df)};S.prototype.oem=function(){return og(this.Df)};
S.prototype.__destroy__=function(){pg(this.Df)};function T(){this.Df=qg();$h(T)[this.Df]=this}T.prototype=Object.create(D.prototype);T.prototype.constructor=T;T.prototype.If=T;T.Jf={};e.OSResults=T;T.prototype.print_scores=function(){rg(this.Df)};T.prototype.get_best_result=T.prototype.Vg=function(){return E(sg(this.Df),P)};Object.defineProperty(T.prototype,"best_result",{get:T.prototype.Vg});T.prototype.get_unicharset=T.prototype.lh=function(){return E(tg(this.Df),si)};
Object.defineProperty(T.prototype,"unicharset",{get:T.prototype.lh});T.prototype.__destroy__=function(){ug(this.Df)};function V(){throw"cannot construct a Pixa, no constructor in IDL";}V.prototype=Object.create(D.prototype);V.prototype.constructor=V;V.prototype.If=V;V.Jf={};e.Pixa=V;V.prototype.get_n=V.prototype.Zf=function(){return vg(this.Df)};Object.defineProperty(V.prototype,"n",{get:V.prototype.Zf});V.prototype.get_nalloc=V.prototype.$f=function(){return wg(this.Df)};
Object.defineProperty(V.prototype,"nalloc",{get:V.prototype.$f});V.prototype.get_refcount=V.prototype.Vf=function(){return xg(this.Df)};Object.defineProperty(V.prototype,"refcount",{get:V.prototype.Vf});V.prototype.get_pix=V.prototype.fh=function(){return E(yg(this.Df),ri)};Object.defineProperty(V.prototype,"pix",{get:V.prototype.fh});V.prototype.get_boxa=V.prototype.Xg=function(){return E(zg(this.Df),Q)};Object.defineProperty(V.prototype,"boxa",{get:V.prototype.Xg});V.prototype.__destroy__=function(){Ag(this.Df)};
(function(){function a(){e.RIL_BLOCK=Bg();e.RIL_PARA=Cg();e.RIL_TEXTLINE=Dg();e.RIL_WORD=Eg();e.RIL_SYMBOL=Fg();e.OEM_TESSERACT_ONLY=Gg();e.OEM_LSTM_ONLY=Hg();e.OEM_TESSERACT_LSTM_COMBINED=Ig();e.OEM_DEFAULT=Jg();e.OEM_COUNT=Kg();e.WRITING_DIRECTION_LEFT_TO_RIGHT=Lg();e.WRITING_DIRECTION_RIGHT_TO_LEFT=Mg();e.WRITING_DIRECTION_TOP_TO_BOTTOM=Ng();e.PT_UNKNOWN=Og();e.PT_FLOWING_TEXT=Pg();e.PT_HEADING_TEXT=Qg();e.PT_PULLOUT_TEXT=Rg();e.PT_EQUATION=Sg();e.PT_INLINE_EQUATION=Tg();e.PT_TABLE=Ug();e.PT_VERTICAL_TEXT=
Vg();e.PT_CAPTION_TEXT=Wg();e.PT_FLOWING_IMAGE=Xg();e.PT_HEADING_IMAGE=Yg();e.PT_PULLOUT_IMAGE=Zg();e.PT_HORZ_LINE=$g();e.PT_VERT_LINE=ah();e.PT_NOISE=bh();e.PT_COUNT=ch();e.DIR_NEUTRAL=dh();e.DIR_LEFT_TO_RIGHT=eh();e.DIR_RIGHT_TO_LEFT=fh();e.DIR_MIX=gh();e.JUSTIFICATION_UNKNOWN=hh();e.JUSTIFICATION_LEFT=ih();e.JUSTIFICATION_CENTER=jh();e.JUSTIFICATION_RIGHT=kh();e.TEXTLINE_ORDER_LEFT_TO_RIGHT=lh();e.TEXTLINE_ORDER_RIGHT_TO_LEFT=mh();e.TEXTLINE_ORDER_TOP_TO_BOTTOM=nh();e.ORIENTATION_PAGE_UP=oh();
e.ORIENTATION_PAGE_RIGHT=ph();e.ORIENTATION_PAGE_DOWN=qh();e.ORIENTATION_PAGE_LEFT=rh();e.PSM_OSD_ONLY=sh();e.PSM_AUTO_OSD=th();e.PSM_AUTO_ONLY=uh();e.PSM_AUTO=vh();e.PSM_SINGLE_COLUMN=wh();e.PSM_SINGLE_BLOCK_VERT_TEXT=xh();e.PSM_SINGLE_BLOCK=yh();e.PSM_SINGLE_LINE=zh();e.PSM_SINGLE_WORD=Ah();e.PSM_CIRCLE_WORD=Bh();e.PSM_SINGLE_CHAR=Ch();e.PSM_SPARSE_TEXT=Dh();e.PSM_SPARSE_TEXT_OSD=Eh();e.PSM_RAW_LINE=Fh();e.PSM_COUNT=Gh()}if(e.runtimeInitialized)a();else{var b=e.onRuntimeInitialized;e.onRuntimeInitialized=
b?function(){b.call(this);a()}:function(){a()}}})();gi.prototype.getValue=function(a){return!!Ga(this.Df+(a||0),"i8")};ti.prototype.getValue=function(a){return Ga(this.Df+4*(a||0),"i32")};pi.prototype.getValue=function(a){return Ga(this.Df+4*(a||0),"float")};wi.prototype.getValue=function(a){return Ga(this.Df+8*(a||0),"double")};vi.prototype.get=oi.prototype.get=ri.prototype.get=function(a){return Ga(this.Df+4*(a||0),"*")};function yi(){this.dg={}}
yi.prototype.wrap=function(a,b){var c=Ih(4);Ia(c,0,"i32");return this.dg[a]=E(c,b)};yi.prototype.bool=function(a){return this.wrap(a,gi)};yi.prototype.i32=function(a){return this.wrap(a,ti)};yi.prototype.f32=function(a){return this.wrap(a,pi)};yi.prototype.f64=function(a){return this.dg[a]=E(Ih(8),wi)};yi.prototype.peek=function(){var a={},b;for(b in this.dg)a[b]=this.dg[b].getValue();return a};yi.prototype.get=function(){var a={},b;for(b in this.dg)a[b]=this.dg[b].getValue(),Hh(this.dg[b].Df);return a};
I.prototype.getBoundingBox=function(a){var b=new yi;this.BoundingBox(a,b.i32("x0"),b.i32("y0"),b.i32("x1"),b.i32("y1"));return b.get()};I.prototype.getBaseline=function(a){var b=new yi;a=!!this.Baseline(a,b.i32("x0"),b.i32("y0"),b.i32("x1"),b.i32("y1"));b=b.get();b.has_baseline=a;return b};I.prototype.getRowAttributes=function(){var a=new yi;this.RowAttributes(a.f32("row_height"),a.f32("descenders"),a.f32("ascenders"));return a.get()};
I.prototype.getWordFontAttributes=function(){var a=new yi,b=this.WordFontAttributes(a.bool("is_bold"),a.bool("is_italic"),a.bool("is_underlined"),a.bool("is_monospace"),a.bool("is_serif"),a.bool("is_smallcaps"),a.i32("pointsize"),a.i32("font_id"));a=a.get();a.font_name=b;return a};e.pointerHelper=yi;va?moduleRtn=e:moduleRtn=new Promise((a,b)=>{oa=a;pa=b});
;return moduleRtn}})();if(typeof exports==="object"&&typeof module==="object"){module.exports=TesseractCore;module.exports.default=TesseractCore}else if(typeof define==="function"&&define["amd"])define([],()=>TesseractCore);
`;
var rd = fu(Jc()),
  h = (o) => document.querySelector(o),
  j;
var ue = 0,
  Ce = [],
  Le = [],
  Ot = [],
  Fo = "edited.pdf",
  ne,
  se = null,
  bi = 2.5,
  q = (o) => {
    h("#st").textContent = o;
  },
  kt = () => j.saveToBuffer("compress,encrypt=no").asUint8Array().slice(),
  vi = "",
  Lo = !1,
  Cn = new Map(),
  Kr = !1;
function Bo(o, n) {
  window.__docVer = (window.__docVer || 0) + 1;
  let r = ge.openDocument(o, "application/pdf");
  if (r.needsPassword()) {
    let e = prompt("This PDF is password protected. Password?");
    if (!e || !r.authenticatePassword(e)) {
      q("Wrong password");
      return;
    }
    ((vi = e), (Lo = !0));
  }
  ((j = r.asPDF?.() || r),
    (ue = n ? Math.min(ue, j.countPages() - 1) : 0),
    Ke());
}
// what a page's font descriptors say about each font: family, weight, italic.
// Needed for fonts whose own name says little: Type 3 fonts from Chrome/Google Docs/Canva ("Type3 (9 0 R)"),
// and fonts named "...-Regular" that are really bold.
const WN = { 100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" };
function fontDescs(page) {
  const m = new Map();
  try {
    const val = (d, k) => { try { const v = d.get(k); return v && !v.isNull() ? v : null; } catch { return null; } };
    const one = (ref) => {
      const f = ref.isIndirect && ref.isIndirect() ? ref.resolve() : ref;
      if (!f || !f.isDictionary()) return;
      const sub = (val(f, "Subtype") || { asName: () => "" }).asName(), bf = val(f, "BaseFont"), base = bf ? bf.asName() : "";
      let fd = val(f, "FontDescriptor");
      if (!fd && sub === "Type0") { const dfs = val(f, "DescendantFonts"); const d0 = dfs && dfs.isArray() && dfs.length ? dfs.get(0) : null; fd = d0 ? val(d0.isIndirect() ? d0.resolve() : d0, "FontDescriptor") : null; }
      if (fd && fd.isIndirect()) fd = fd.resolve();
      const fam0 = fd && val(fd, "FontFamily"), fname = fd && val(fd, "FontName");
      const weight = fd && val(fd, "FontWeight") ? fd.get("FontWeight").asNumber() : 0;
      const flags = fd && val(fd, "Flags") ? fd.get("Flags").asNumber() : 0, ang = fd && val(fd, "ItalicAngle") ? fd.get("ItalicAngle").asNumber() : 0;
      const nm = (base || (fname ? fname.asName() : "")).replace(/^[A-Z]{6}\+/, "");
      const fam = fam0 ? (fam0.isString() ? fam0.asString() : fam0.asName()) : nm.replace(/[-,].*$/, "");
      const nameW = /black|heavy/i.test(nm) ? 900 : /extra ?bold|ultra ?bold/i.test(nm) ? 800 : /semi ?bold|demi/i.test(nm) ? 600 : /bold/i.test(nm) ? 700 : /medium/i.test(nm) ? 500 : 0;
      const w = weight || nameW || (flags & 262144 ? 700 : 400), it = ang !== 0 || !!(flags & 64) || /italic|oblique/i.test(nm);
      // a name the font matcher understands, e.g. "DMSans-SemiBoldItalic"
      const synth = fam ? fam.replace(/\s+/g, "") + "-" + (WN[Math.round(w / 100) * 100] || "Regular").replace(/^Regular$/, it ? "" : "Regular") + (it ? "Italic" : "") : "";
      const rec = { fam, w, it, synth: synth.replace(/-$/, ""), t3: sub === "Type3" };
      if (f.isIndirect && ref.isIndirect && ref.isIndirect()) m.set("Type3 (" + ref.asIndirect() + " 0 R)", rec);
      nm && !m.has(nm) && m.set(nm, rec);
    };
    const walk = (res, depth) => {
      if (!res || depth > 3) return;
      if (res.isIndirect && res.isIndirect()) res = res.resolve();
      const fonts = val(res, "Font"); fonts && fonts.isDictionary() && fonts.forEach((v) => { try { one(v); } catch {} });
      const xo = val(res, "XObject");
      xo && xo.isDictionary() && xo.forEach((v) => { try { const x = v.isIndirect() ? v.resolve() : v; const st = val(x, "Subtype"); if (st && st.asName() === "Form") walk(val(x, "Resources"), depth + 1); } catch {} });
    };
    walk(page.getObject().getInheritable("Resources"), 0);
  } catch {}
  return m;
}
// letters drawn both filled and outlined ("fake bold", text render mode 2): Word, some printers and PDF makers
function strokedGlyphs(page) {
  const filled = new Set(), both = new Set();
  try {
    const key = (x, y) => Math.round(x * 4) + "|" + Math.round(y * 4);
    const pts = (text, m, out, need) => text.walk({ showGlyph(f, t) { const x = m[0] * t[4] + m[2] * t[5] + m[4], y = m[1] * t[4] + m[3] * t[5] + m[5], k = key(x, y); if (!need || need.has(k)) out.add(k); } });
    const dev = new ie({ fillText(t, m) { try { pts(t, m, filled); } catch {} }, strokeText(t, st, m) { try { pts(t, m, both, filled); } catch {} } });
    page.run(dev, [1, 0, 0, 1, 0, 0]);
    try { dev.close(); } catch {}
    both.key = key;
  } catch {}
  return both;
}
function Ei(o) {
  let n = [],
    r;
  const SB = strokedGlyphs(o), FD = fontDescs(o), fdOf = (nm) => FD.get(nm) || FD.get((nm || "").replace(/^[A-Z]{6}\+/, ""));
  // correct bold/italic/family from the descriptor (keeps everything else as MuPDF reports it)
  const fix = (s) => {
    const d = fdOf(s.f); if (!d) return;
    if (d.w >= 600) s.bold = true;
    if (d.it) s.it = true;
    if (d.t3) { s.f = d.synth || s.f; s.fo = null; }
  };
  return (
    o.toStructuredText("preserve-whitespace").walk({
      beginLine(e) {
        r = {
          t: "",
          b: e,
          f: "",
          s: 12,
          col: [0, 0, 0],
          ser: !1,
          mono: !1,
          bold: !1,
          sk: [],
          sty: [],
          xs: [],
        };
      },
      onChar(e, f, p, d, l, g) {
        const fb = SB.size > 0 && SB.has(SB.key(f[0], f[1]));
        Rk.fb = fb; fb && !p.isBold() && (r.fake = !0);
        (r.t || ((r.ox = f[0]), (r.oy = f[1])),
          r.fo || (r.fo = p),
          Rk(r, e, p, d, g, l),
          (r.it = p.isItalic()),
          (r.t += e),
          (r.f = p.getName()),
          (r.s = d),
          (r.col = g),
          (r.ser = p.isSerif()),
          (r.mono = p.isMono()),
          (r.bold = p.isBold() || fb));
      },
      endLine() {
        if (r.t.trim()) {
          r.sty.forEach(fix);
          const d = fdOf(r.f);
          r.fake && r.bold && r.fo && !r.fo.isBold() && (r.fo = null);
          if (d) { d.w >= 600 && (r.bold = !0); d.it && (r.it = !0); d.t3 && ((r.f = d.synth || r.f), (r.fo = null)); }
          (r.fam = fm(r.f, Cc(r.f, r.fo), 1)), r.sty.forEach((s) => (s.fam = fm(s.f, Cc(s.f, s.fo), 1))), n.push(r);
        }
      },
    }),
    n
  );
}
// undo history keeps whole-file snapshots: cap it so big PDFs don't run out of memory
function capUndo() {
  const LIM = matchMedia("(pointer:coarse)").matches ? 160e6 : 320e6;
  let tot = 0;
  for (const b of Le) tot += b.length;
  for (const b of Ot) tot += b.length;
  let dropped = 0;
  while ((tot > LIM || Le.length > 200) && Le.length > 3) { tot -= Le.shift().length; dropped++; }
  dropped && (window.__undoCapped = (window.__undoCapped || 0) + dropped);
}
function Ke() {
  capUndo();
  (Cn.forEach((r) => URL.revokeObjectURL(r)), Cn.clear());
  let o = j.loadPage(ue);
  ne = o.getBounds();
  let n = o.toPixmap(dt.scale(bi, bi), Q.DeviceRGB, !1, !0).asPNG();
  ((window.__prevImg && URL.revokeObjectURL(window.__prevImg)),
    (window.__prevImg = h("#img").src = URL.createObjectURL(new Blob([n], { type: "image/png" }))),
    (Ce = Ei(o)),
    (Me = ne[2] - ne[0]),
    (Ze = ne[3] - ne[1]),
    (h("#pg").style.aspectRatio = Me + "/" + Ze),
    Ve && Ve.pi !== ue && (Ve = null),
    Yc !== ue && ((Be = new Set()), (Yc = ue)));
  try {
    Rt = ki(o).map((r) => ({ m: r.m, r: Bu(r.m), w: r.w, h: r.h }));
  } catch {
    Rt = [];
  }
  try {
    wi = o
      .getAnnotations()
      .filter(
        (r) => !["Link", "Popup", "Widget", "Redact"].includes(r.getType()),
      )
      .map((r) => ({ r: r.getBounds(), t: r.getType() }));
  } catch {
    wi = [];
  }
  try {
    Kr = o.getObject().get("PdfEdOcr").asBoolean();
  } catch {
    Kr = !1;
  }
  try {
    let r = Sd(o);
    ((Di = r.sq), (gi = r.hr));
  } catch {
    ((Di = []), (gi = []));
  }
  Od(Ce, gi);
  try {
    Ir = o
      .getWidgets()
      .map((r) => ({
        r: r.getBounds(),
        t: r.getFieldType(),
        n: r.getName(),
        ro: r.isReadOnly(),
        ml: r.isMultiline(),
        v: r.getValue(),
        mx: r.getMaxLen(),
        o: r.isChoice() ? r.getOptions() : null,
      }));
  } catch {
    Ir = [];
  }
  (Ou(),
    Mu(),
    qe(),
    no(),
    (h("#pn").textContent = `${ue + 1} / ${j.countPages()}`),
    (h("#undo").disabled = !Le.length),
    (h("#redo").disabled = !Ot.length),
    q(Pi()),
    window.__onShow && window.__onShow());
}
var Qr = (o) => (
  (o = o || [0]),
  "#" +
    (o.length >= 3 ? o.slice(0, 3) : [o[0], o[0], o[0]])
      .map((r) =>
        Math.round(Math.max(0, Math.min(1, r)) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
);
function Pu(o) {
  if (
    ((se = Ce[o]),
    (h("#tx").value = se.t.trimEnd()),
    (h("#sz").value = Math.round(se.s * 10) / 10),
    (h("#fam").value = se.fo ? "ORIG" : se.fam),
    (h("#bd").checked = se.bold),
    (h("#it").checked = !!se.it),
    (h("#ul").checked = !!se.ulr),
    (h("#cl").value = Qr(se.col)),
    Kr)
  )
    try {
      h("#cl").value = Qr(Fd(Nd(j.loadPage(ue)), Gn(se)).ink);
    } catch {}
  ((h("#del").hidden = !1), (se.init = initSnap()), (h("#sheet").hidden = !1), h("#tx").focus(), inlOpen("line"));
}
h("#cancel").onclick = () => {
  h("#sheet").hidden = !0;
};
h("#apply").onclick = () => {
  let o = se,
    n = h("#tx").value,
    r = parseFloat(h("#sz").value) || o.s,
    e = h("#cl").value,
    f = [1, 3, 5].map((d) => parseInt(e.substr(d, 2), 16) / 255),
    p = h("#fam").value;
  try {
    (window.__docVer = (window.__docVer || 0) + 1, Le.push(kt()));
    let d = j.loadPage(ue),
      l = o.b;
    (d.createAnnotation("Redact").setRect(l),
      d.applyRedactions(!1, at.REDACT_IMAGE_NONE));
    let w = ne[2],
      D = d.createAnnotation("FreeText"),
      I = Math.min(
        w - l[0] - 4,
        Math.max(l[2] - l[0], n.length * r * 0.62) + r * 2,
      );
    (D.setRect([l[0] - 2, l[1] - 1, l[0] + I, l[3] + r * 0.6 + 2]),
      D.setContents(n));
    let E = h("#bd").checked
      ? { Helv: "HeBo", TiRo: "TiBo", Cour: "CoBo" }[p]
      : p;
    try {
      D.setDefaultAppearance(E, r, f);
    } catch {
      D.setDefaultAppearance(p, r, f);
    }
    (D.setBorderWidth(0),
      D.update(),
      j.bake(!0, !1),
      (h("#sheet").hidden = !0),
      Ke(),
      q("Edited. Save when done."));
  } catch (d) {
    (Le.pop(), q("Edit failed: " + d.message));
  }
};
h("#undo").onclick = () => {
  Le.length && (Ot.push(kt()), Bo(Le.pop(), !0));
};
h("#redo").onclick = () => {
  Ot.length && ((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), Bo(Ot.pop(), !0));
};
h("#prev").onclick = () => {
  ue > 0 && (ue--, Ke());
};
h("#next").onclick = () => {
  j && ue < j.countPages() - 1 && (ue++, Ke());
};
h("#file").onchange = async (o) => {
  let n = o.target.files[0];
  if (n) {
    ((Fo = n.name.replace(/\.pdf$/i, "") + "-edited.pdf"),
      (Le = []),
      (Ot = []),
      (vi = ""),
      (Lo = !1),
      Gc(),
      q("Opening\u2026"));
    try {
      Bo(new Uint8Array(await n.arrayBuffer()));
      // several PDFs chosen or dropped at once: combine them in that order
      const more = [...o.target.files].slice(1);
      if (more.length && j && !j.needsPassword()) {
        let added = 0;
        for (const f of more) {
          try { const d = ge.openDocument(new Uint8Array(await f.arrayBuffer()), "application/pdf"); if (d.needsPassword()) continue; const c = d.countPages(), at = j.countPages(); for (let i = 0; i < c; i++) j.graftPage(at + i, d, i); added++; } catch {}
        }
        Fo = "combined.pdf"; Bo(kt(), !0); Le = []; Ot = [];
        q(`Combined ${added + 1} PDFs (${j.countPages()} pages). Save when done.`);
      }
    } catch (r) {
      q("Can't open: " + r.message);
    }
    ((h("#empty").hidden = !0),
      (h("#viewer").hidden = !1),
      (h("#save").disabled = !1));
  }
};
h("#save").onclick = () => Wu();
h("#empty").hidden = !1;
h("#boot").remove();
h("#file").disabled = !1;
q("Ready. Tap Open PDF.");
h("#open").onclick = () => h("#file").click();
var pe = "edit",
  Yt = [];
var Me = 1,
  Ze = 1,
  Pt = null,
  Zr = null,
  er = {
    edit: "Click text to edit it, drag it to move it, or click empty space to add text",
    add: "Tap anywhere on the page to add new text",
    move: "Drag a line of text to move it",
    rows: "Click a table row for row and column options",
  },
  Pi = () =>
    Ce.length || pe === "add"
      ? er[pe]
      : "This page is a picture with no text yet. Read its text (OCR) to edit it.",
  yi = (o) => (
    (o = o || [0]),
    o.length >= 4
      ? [
          (1 - o[0]) * (1 - o[3]),
          (1 - o[1]) * (1 - o[3]),
          (1 - o[2]) * (1 - o[3]),
        ]
      : o.length >= 3
        ? o.slice(0, 3)
        : [o[0], o[0], o[0]]
  );
function rn(o, n) {
  let r = document.createElement("div");
  return (
    (r.className = n),
    (r.style.cssText = `left:${((o[0] - ne[0]) / Me) * 100}%;top:${((o[1] - ne[1]) / Ze) * 100}%;width:${((o[2] - o[0]) / Me) * 100}%;height:${((o[3] - o[1]) / Ze) * 100}%`),
    h("#boxes").appendChild(r),
    r
  );
}
function Su() {
  let o = [],
    n = [],
    r = [];
  try {
    let l = 0.8,
      g = [0, 0, 0],
      w = !1,
      D = j.loadPage(ue),
      I = (L, R, H, F) => {
        w ||
          (Math.abs(F - R) < 0.8 && Math.abs(H - L) > 25
            ? o.push({
                y: (R + F) / 2,
                a: Math.min(L, H),
                b: Math.max(L, H),
                w: l,
                c: g,
              })
            : Math.abs(H - L) < 0.8 &&
              Math.abs(F - R) > 8 &&
              n.push({
                x: (L + H) / 2,
                a: Math.min(R, F),
                b: Math.max(R, F),
                w: l,
                c: g,
              }));
      },
      E = (L, R, H) => [L[0] * R + L[2] * H + L[4], L[1] * R + L[3] * H + L[5]],
      N = (L, R, H) => {
        let F,
          V,
          W,
          O,
          A = [],
          C = [];
        L.walk({
          moveTo(ae, v) {
            (([F, V] = E(R, ae, v)), (W = F), (O = V), (A = [F]), (C = [V]));
          },
          lineTo(ae, v) {
            let [$, le] = E(R, ae, v);
            (I(F, V, $, le), (F = $), (V = le), A.push(F), C.push(V));
          },
          curveTo() {},
          closePath() {
            if ((I(F, V, W, O), H)) {
              let ae = Math.max(...A) - Math.min(...A),
                v = Math.max(...C) - Math.min(...C);
              if (v < 3.2 && ae > 25) {
                let $ = (Math.max(...C) + Math.min(...C)) / 2;
                o.push({
                  y: $,
                  a: Math.min(...A),
                  b: Math.max(...A),
                  w: Math.max(v, 0.5),
                  c: g,
                });
              } else
                ae >= 3 && v >= 3 && A.length <= 5
                  ? r.push({
                      x0: Math.min(...A),
                      y0: Math.min(...C),
                      x1: Math.max(...A),
                      y1: Math.max(...C),
                      c: g,
                    })
                  : ae < 3.2 &&
                    v > 8 &&
                    n.push({
                      x: (Math.max(...A) + Math.min(...A)) / 2,
                      a: Math.min(...C),
                      b: Math.max(...C),
                      w: Math.max(ae, 0.5),
                      c: g,
                    });
            }
          },
        });
      };
    D.run(
      new ie({
        strokePath(L, R, H, F, V) {
          try {
            ((l = Math.max(0.4, R.getLineWidth() * Math.abs(H[0] || 1))),
              (g = yi(V)));
          } catch {}
          N(L, H, !1);
        },
        fillPath(L, R, H, F, V) {
          try {
            g = yi(V);
          } catch {}
          ((w = !0), N(L, H, !0), (w = !1));
        },
      }),
      dt.identity,
    );
  } catch {
    return [];
  }
  o.sort((l, g) => l.y - g.y);
  let e = [];
  for (let l of o) {
    let g = e[e.length - 1],
      w = l.b - l.a;
    g && Math.abs(g.y - l.y) < 1.5
      ? ((g.a = Math.min(g.a, l.a)),
        (g.b = Math.max(g.b, l.b)),
        w > g.len && ((g.len = w), (g.w = l.w), (g.c = l.c)))
      : e.push({ ...l, len: w });
  }
  let f = e.filter((l) => l.b - l.a > 80),
    p = [];
  for (let l of f) {
    let g = p.find((w) => {
      let D = w[w.length - 1],
        I = w.length > 1 ? D.y - w[w.length - 2].y : 0;
      return (
        Math.abs(D.a - l.a) < 12 &&
        Math.abs(D.b - l.b) < 12 &&
        l.y - D.y < Math.max(110, 2.5 * I)
      );
    });
    g ? g.push(l) : p.push([l]);
  }
  // Two tables of the same width with a small gap between them are not one table (1.3.x).
  // Cut a run of rules where the gap is not part of the table: no column line runs through it (for
  // tables with column lines), text sits in it outside the table's edges (a heading), or (tables
  // without column lines) it is an empty gap much taller than the table's rows.
  {
    const inX = (v, D, l) => v.x >= Math.min(D.a, l.a) - 2 && v.x <= Math.max(D.b, l.b) + 2;
    const spanned = (D, l) => {
      const gap = l.y - D.y, cov = new Map();
      for (const v of n) {
        if (!inX(v, D, l)) continue;
        const ov = Math.min(v.b, l.y) - Math.max(v.a, D.y);
        if (ov <= 0) continue;
        const k = Math.round(v.x / 1.5);
        cov.set(k, (cov.get(k) || 0) + ov);
      }
      for (const c of cov.values()) if (c >= 0.8 * gap) return !0;
      return !1;
    };
    const mid = (O) => (O.b[1] + O.b[3]) / 2;
    const heading = (D, l) =>
      Ce.some((O) => mid(O) > D.y + 0.5 && mid(O) < l.y - 0.5 && O.b[2] > Math.min(D.a, l.a) - 2 && O.b[0] < Math.max(D.b, l.b) + 2 &&
        (O.b[0] < Math.min(D.a, l.a) - 2 || O.b[2] > Math.max(D.b, l.b) + 2));
    const empty = (D, l) => !Ce.some((O) => mid(O) > D.y && mid(O) < l.y && O.b[2] > D.a && O.b[0] < D.b);
    const out = [];
    for (const grp of p) {
      if (grp.length < 2) { out.push(grp); continue; }
      const hasV = n.some((v) => v.x >= grp[0].a - 2 && v.x <= grp[0].b + 2 && v.a < grp[grp.length - 1].y && v.b > grp[0].y);
      const gaps = grp.slice(1).map((l, k) => l.y - grp[k].y).sort((a, b) => a - b), med = gaps[gaps.length >> 1];
      let cur = [grp[0]];
      for (let k = 1; k < grp.length; k++) {
        const D = grp[k - 1], l = grp[k], gap = l.y - D.y;
        const cut = (hasV && !spanned(D, l)) || heading(D, l) || (!hasV && gap > 2.2 * med && empty(D, l));
        if (cut) { out.push(cur); cur = [l]; } else cur.push(l);
      }
      out.push(cur);
    }
    p = out;
  }
  let d = p
    .filter((l) => l.length >= 3)
    .map((l) =>
      l.slice(1).map((g, w) => {
        let D = l[w],
          I = D.y,
          E = g.y,
          N = Math.min(...l.map((O) => O.a)),
          L = Math.max(...l.map((O) => O.b)),
          R = l[0].y,
          H = l[l.length - 1].y,
          F = [];
        n.filter(
          (O) => O.x >= N - 2 && O.x <= L + 2 && O.b > R - 2 && O.a < H + 2,
        )
          .sort((O, A) => O.x - A.x)
          .forEach((O) => {
            let A = F[F.length - 1],
              C = O.b - O.a;
            A && O.x - A.x < 1.5
              ? C > A.len && ((A.len = C), (A.w = O.w), (A.c = O.c))
              : F.push({ x: O.x, w: O.w, c: O.c, len: C });
          });
        let V = { rules: l, cols: F, top: R, bottom: H, x0: N, x1: L };
        return {
          ls: Ce.filter((O) => {
            let A = (O.b[1] + O.b[3]) / 2;
            return A > I && A < E && O.b[0] >= N - 2 && O.b[2] <= L + 2;
          }),
          y0: I,
          y1: E,
          x0: N,
          x1: L,
          ruled: !0,
          tm: V,
          rt: D,
          rb: g,
        };
      }),
    );
  return (
    d.forEach((l) => {
      let g = l[0].tm;
      if (g.cols.length) return;
      let w = l.map((L) => L.y1 - L.y0).sort((L, R) => L - R),
        D = w[w.length >> 1],
        I = g.top,
        E = I - D,
        N = Ce.filter((L) => {
          let R = (L.b[1] + L.b[3]) / 2;
          return R > E && R < I && L.b[0] >= g.x0 - 2 && L.b[2] <= g.x1 + 2;
        });
      N.length >= 2 &&
        ((g.top = E),
        l.unshift({
          ls: N,
          y0: E,
          y1: I,
          x0: g.x0,
          x1: g.x1,
          ruled: !0,
          virt: !0,
          tm: g,
          rt: null,
          rb: l[0].rt,
        }));
    }),
    d.forEach((l) => {
      let g = l[0].tm;
      ((g.ruled = !0),
        (g.fills = r.filter(
          (w) =>
            w.x0 >= g.x0 - 3 &&
            w.x1 <= g.x1 + 3 &&
            w.y0 >= g.top - 3 &&
            w.y1 <= g.bottom + 3 &&
            (w.x1 - w.x0) * (w.y1 - w.y0) < 0.9 * Me * Ze,
        )));
    }),
    d
  );
}
function Ou() {
  Yt = Su();
  {
    let o = (p) => {
        let d = (p.b[1] + p.b[3]) / 2;
        return Yt.some(
          (l) =>
            d > l[0].y0 - 2 &&
            d < l[l.length - 1].y1 + 2 &&
            p.b[0] >= l[0].x0 - 3 &&
            p.b[2] <= l[0].x1 + 3,
        );
      },
      n = Ce.filter((p) => !o(p)).sort(
        (p, d) => p.b[1] + p.b[3] - (d.b[1] + d.b[3]),
      ),
      r = [];
    for (let p of n) {
      let d = r[r.length - 1],
        l = p.b[3] - p.b[1];
      if (
        d &&
        (Math.min(d.y1, p.b[3]) - Math.max(d.y0, p.b[1]) >
          0.5 * Math.min(d.y1 - d.y0, l) ||
          (d.ls.length >= 3 &&
            p.b[1] - d.y1 < 0.15 * l &&
            d.ls.some((w) => Math.abs(w.b[0] - p.b[0]) < 3)))
      ) {
        (d.ls.push(p),
          (d.y0 = Math.min(d.y0, p.b[1])),
          (d.y1 = Math.max(d.y1, p.b[3])),
          (d.x0 = Math.min(d.x0, p.b[0])),
          (d.x1 = Math.max(d.x1, p.b[2])));
        continue;
      }
      r.push({ ls: [p], y0: p.b[1], y1: p.b[3], x0: p.b[0], x1: p.b[2] });
    }
    let e = [],
      f = () => {
        if (e.length >= 3) {
          let p = {
            ruled: !1,
            rules: [],
            cols: [],
            fills: [],
            top: e[0].y0,
            bottom: e[e.length - 1].y1,
            x0: Math.min(...e.map((d) => d.x0)),
            x1: Math.max(...e.map((d) => d.x1)),
          };
          (e.forEach((d, l) => {
            ((d.tm = p),
              (d.pitch = e[l + 1]
                ? e[l + 1].y0 - d.y0
                : l
                  ? d.y0 - e[l - 1].y0
                  : d.y1 - d.y0));
          }),
            Yt.push(e));
        }
        e = [];
      };
    for (let p of r) {
      let d = p.ls.length >= 3,
        l = e[e.length - 1];
      d && (!l || p.y0 - l.y1 < Math.max(l.y1 - l.y0, p.y1 - p.y0) * 1.3)
        ? e.push(p)
        : (f(), d && (e = [p]));
    }
    f();
  }
  Yt.forEach((o, n) =>
    o.forEach((r, e) => {
      ((r.tb = n), (r.i = e));
    }),
  );
}
function qe() {
  ((h("#boxes").innerHTML = ""),
    (h("#pg").className =
      pe +
      (wr ? " grid" : "") +
      (pe === "select" && Tr ? " mq" : "") +
      (pe === "draw" ? " draw" + (xe === "pan" ? " pan" : "") : "") +
      (pe === "forms" && Bn.startsWith("add") ? " draw" : "")));
  {
    let o = h("#pg").style;
    (o.setProperty("--gx", (10 / Me) * 100 + "%"),
      o.setProperty("--gy", (10 / Ze) * 100 + "%"),
      o.setProperty("--g5x", (50 / Me) * 100 + "%"),
      o.setProperty("--g5y", (50 / Ze) * 100 + "%"));
  }
  if (pe === "para") {
    ld.forEach((o) => {
      let n = rn([o.b[0] - 1, o.b[1], o.b[2] + 1, o.b[3]], "pb");
      n.onclick = () => ju(o);
    });
    return;
  }
  if (pe === "find") {
    let o = St[xr];
    St.filter((n) => n.p === ue).forEach((n) => {
      let r = Ce[n.k];
      if (!r) return;
      let cls = "bx mt" + (o && o.p === n.p && o.k === n.k ? " act" : ""),
        t = Gn(r),
        re = hd(),
        m,
        any = !1;
      for (re.lastIndex = 0; (m = re.exec(r.t)) !== null; ) {
        if (m[0].length === 0) {
          re.lastIndex++;
          continue;
        }
        let a1 = r.xs && r.xs[m.index],
          b1 = r.xs && r.xs[m.index + m[0].length - 1];
        ((rn(a1 && b1 ? [a1[0] - 0.6, t[1], b1[1] + 0.6, t[3]] : t, cls).style.pointerEvents = "none"), (any = !0));
      }
      any || (rn(t, cls).style.pointerEvents = "none");
    });
    return;
  }
  if (pe !== "redact") {
    if (pe === "forms") {
      Ir.forEach((o, n) => {
        let r = rn([o.r[0] - 1, o.r[1] - 1, o.r[2] + 1, o.r[3] + 1], "fb");
        r.onclick = () => {
          Bn === "props" ? window.__fieldProps && window.__fieldProps(n, r) : (Bn === "fill" || Bn === "del") && Ku(n);
        };
      });
      return;
    }
    if (pe === "draw") {
      xe === "sel" &&
        wi.forEach((o, n) => {
          let r = rn(
            [o.r[0] - 2, o.r[1] - 2, o.r[2] + 2, o.r[3] + 2],
            "ib an" + (Qn === n ? " sel" : ""),
          );
          r.dataset.i = n;
          r.onclick = () => {
            ((Qn = n), (h("#dsel").hidden = !1), qe());
          };
        });
      return;
    }
    if (pe === "select") {
      Hu();
      return;
    }
    if (pe === "img") {
      if (!Ve) {
        Rt.forEach((n, r) => {
          let e = rn(n.r, "ib");
          e.onclick = () => Dd(r);
        });
        return;
      }
      let o = rn(Ve.r, "im");
      ((Ve.el = o),
        ["nw", "ne", "sw", "se"].forEach((n) => {
          let r = document.createElement("div");
          ((r.className = "ih " + n), (r.dataset.c = n), o.appendChild(r));
        }),
        (o.onpointerdown = (n) => {
          (n.preventDefault(),
            (Xn = {
              c: n.target.dataset.c || "move",
              sx: n.pageX,
              sy: n.pageY,
            }));
        }));
      return;
    }
    if (pe === "cols") {
      Yt.forEach((o) => {
        let n = o[0].tm;
        if (!(!n.ruled || n.cols.length < 3))
          for (let r = 0; r < n.cols.length - 1; r++) {
            let e = rn([n.cols[r].x, n.top, n.cols[r + 1].x, n.bottom], "rw");
            e.onclick = () => Fu(o, r);
          }
      });
      return;
    }
    if (pe === "rows") {
      Yt.forEach((o) =>
        o.forEach((n) => {
          let r = rn(
            [n.x0 - 2, n.y0 - 1, n.x1 + 2, n.y1 + 1],
            "rw" + (n.ls.length ? "" : " em"),
          );
          r.onclick = (ev) => {
            const pr = h("#pg").getBoundingClientRect();
            ((window.__rowX = ne[0] + ((ev.clientX - pr.left) / pr.width) * Me), ku(n));
          };
        }),
      );
      return;
    }
    pe === "edit" &&
      Rt.forEach((im, k) => {
        if ((im.r[2] - im.r[0]) * (im.r[3] - im.r[1]) > 0.6 * Me * Ze) return;
        let e = rn(im.r, "ib eimg");
        ((e.title = "Click to move or resize this picture"),
          (e.onclick = (ev) => {
            if (ev && (ev.shiftKey || ev.ctrlKey || ev.metaKey)) return window.__ed.selectToggle("i" + k);
            Date.now() - (window.__movedAt || 0) < 500 ||
              ((window.__imgFromEdit = !0), h("[data-m=img]").click(), Dd(k));
          }));
      });
    Ce.forEach((o) => {
      let n = rn(Gn(o), "bx");
      (pe === "edit" &&
          ((n.__ln = o),
          (n.onpointerdown = (r) => eDown(r, o)),
          (n.onclick = (ev) => {
            if (Date.now() - (window.__movedAt || 0) < 500) return;
            if (ev && (ev.shiftKey || ev.ctrlKey || ev.metaKey)) return window.__ed.selectToggle("t" + Ce.indexOf(o));
            window.__lastLine = o;
            const q = ld.find((z) => z.ls.includes(o));
            q && q.ls.length > 1 && q.ls.every((l) => !l.sty || l.sty.length < 2) ? ju(q) : Pu(Ce.indexOf(o));
          })),
        pe === "move" && (n.onpointerdown = (r) => Ru(r, n, o)));
    });
  }
}
function vn(o, n, r) {
  r = r || Ce;
  let e = o.b,
    f = [[e[1] + 0.3, e[3] - 0.3]];
  for (let p of r) {
    if (
      p === o ||
      (n && n.has(p)) ||
      p.b[2] <= e[0] + 0.5 ||
      p.b[0] >= e[2] - 0.5
    )
      continue;
    let d = p.b[1],
      l = p.b[3];
    f = f.flatMap(([g, w]) => {
      if (l <= g || d >= w) return [[g, w]];
      let D = [];
      return (d > g && D.push([g, d - 0.3]), l < w && D.push([l + 0.3, w]), D);
    });
  }
  return (
    (f = f
      .filter(([p, d]) => d - p > 0.3)
      .sort((p, d) => d[1] - d[0] - (p[1] - p[0]))),
    f.length
      ? [e[0] - 0.5, f[0][0], e[2] + 0.5, f[0][1]]
      : [e[0] - 0.5, o.oy - 0.45 * o.s, e[2] + 0.5, o.oy - 0.05 * o.s]
  );
}
var Gn = (o) => [o.b[0] - 1, o.oy - 0.76 * o.s, o.b[2] + 1, o.oy + 0.24 * o.s],
  eo = (o, n, r) => ({
    ox: o.ox + n,
    oy: o.oy + r,
    txt: o.t.trimEnd(),
    size: o.s,
    col: yi(o.col),
    fam: o.fam,
    fo: o.fo,
    bold: o.bold,
    it: o.it,
    ul: !!o.ulr,
    runs: runsFor(o, o.t.trimEnd()),
  });
function En(o, n, r, e = 0, f = [], p = 0, d = !1, l = null, g = []) {
  try {
    ((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []), (Kn = !1));
    let w = j.loadPage(ue),
      D = Kr ? Fi(w, o) : [];
    for (let I of o) w.createAnnotation("Redact").setRect(I);
    if ((o.length && w.applyRedactions(d, p, e), g.length)) {
      for (let I of g) w.createAnnotation("Redact").setRect(I);
      w.applyRedactions(!1, 0, 2, 1);
    }
    (l || D.length) &&
      ko(zt, j, w, [...((l && l.fills) || []), ...D], (l && l.segs) || []);
    for (let I of n) (br(zt, j, w, I), I.fell && (Kn = !0));
    for (let I of f) {
      let E = w.createAnnotation("Line");
      (E.setLine([I.x0, I.y0], [I.x1, I.y1]),
        E.setBorderWidth(I.w),
        E.setColor(I.c),
        E.update());
    }
    (f.length && j.bake(!0, !1),
      (h("#sheet").hidden = !0),
      (h("#rs").hidden = !0),
      Ke(),
      q(r + (Kn ? cd : "")));
  } catch (w) {
    (Le.pop(), Ke(), q("Failed: " + w.message));
  }
}
h("#apply").onclick = () => {
  let o = h("#tx").value,
    n = parseFloat(h("#sz").value) || 12,
    r = h("#cl").value,
    e = [1, 3, 5].map((p) => parseInt(r.substr(p, 2), 16) / 255),
    f = { txt: o, size: n, col: e, ...Go(se), ul: h("#ul").checked };
  const X = window.__inlFmt || {};
  (X.runs ? (f.runs = fmtRuns(se, X.runs, f, o)) : se && se.sty && se.sty.length > 1 && o.indexOf("\n") < 0 && !styleTouched() && (f.runs = runsFor(se, o)),
  X.align && X.align !== "left" && ((f.align = X.align), (f.boxW = X.width || (se ? Math.max(1, se.b[2] - se.ox) : 0))),
  X.spacing && (f.lead = n * X.spacing),
  se
    ? ((f.ox = se.ox),
      (f.oy = se.oy),
      En(
        [vn(se)],
        [f],
        "Edited. Save when done.",
        0,
        [],
        0,
        !1,
        null,
        rr([se]),
      ))
    : o.trim()
      ? ((f.ox = Zr[0]),
        (f.oy = Zr[1] + n * 0.9),
        En([], [f], "Text added. Save when done."))
      : (h("#sheet").hidden = !0));
};
h("#pg").addEventListener("click", (o) => {
  if ((pe !== "add" && pe !== "edit") || !j || window.__inlBusy || Date.now() - (window.__movedAt || 0) < 500 || (o.target.closest && o.target.closest(".bx,#inl"))) return;
  let n = h("#pg").getBoundingClientRect();
  ((Zr = [
    ne[0] + ((o.clientX - n.left) / n.width) * Me,
    ne[1] + ((o.clientY - n.top) / n.height) * Ze,
  ]),
    (se = null),
    (h("#del").hidden = !0),
    (h("#tx").value = ""),
    (h("#sz").value = 12),
    (h("#fam").value = "Helv"),
    (h("#bd").checked = !1),
    (h("#it").checked = !1),
    (h("#ul").checked = !1),
    (h("#cl").value = "#000000"),
    (h("#sheet").hidden = !1),
    h("#tx").focus(),
    inlOpen("add"));
});
function ku(o) {
  Pt = o;
  let n = Yt[o.tb].slice(o.i + 1).filter((r) => r.ls.length).length;
  const tm = Yt[o.tb] && Yt[o.tb][0].tm,
    cs = tm && tm.ruled && tm.cols && tm.cols.length >= 3 ? tm.cols : null,
    x = window.__rowX;
  let cj = -1;
  if (cs && x != null) for (let j = 0; j < cs.length - 1; j++) x >= cs[j].x && x < cs[j + 1].x && (cj = j);
  ((window.__rowCol = cj >= 0 ? { t: Yt[o.tb], j: cj } : null),
    (h("#rcol").hidden = cj < 0),
    (h("#rcol").textContent = "Delete column " + (cj + 1)),
    (h("#rcw").hidden = cj < 0),
    (h("#rcn").textContent = "Column " + (cj + 1) + ":"),
    (h("#rmg").hidden = !(cs && cj >= 0 && cj < cs.length - 2 && o.ruled)),
    (h("#rt").textContent = o.ls.length
    ? `Row ${o.i + 1} \u00b7 ${o.ls.length} cell${o.ls.length > 1 ? "s" : ""}`
    : "Empty row"),
    (h("#bdw").hidden = !o.ruled),
    (h("#bdr").checked = !!o.ruled),
    od(),
    (h("#rs").hidden = !1));
}
function od() {
  let o = h("#bdr").checked && Pt.ruled;
  ((h("#gapw").hidden =
    o || !Yt[Pt.tb].slice(Pt.i + 1).some((n) => n.ls.length)),
    o && (h("#gap").checked = !1));
}
h("#bdr").onchange = od;
h("#rcancel").onclick = () => {
  h("#rs").hidden = !0;
};
h("#rdel").onclick = () => {
  if (h("#bdr").checked && Pt.ruled) {
    let p = Yt[Pt.tb];
    to(
      p,
      p.filter((d) => d !== Pt).map((d) => ({ src: d, h: Zn(d) })),
      Pt.i,
      null,
      "Row and borders removed. Save when done.",
    );
    return;
  }
  let o = Pt,
    n = Yt[o.tb],
    r = (p) => {
      if (p.ruled) return [p.x0 + 1.5, p.y0 + 1.5, p.x1 - 1.5, p.y1 - 1.5];
      let d = (p.y1 - p.y0) * 0.15;
      return [p.x0 - 1, p.y0 + d, p.x1 + 1, p.y1 - d];
    },
    e = [r(o)],
    f = [];
  if (h("#gap").checked && n[o.i + 1])
    for (let p of n.slice(o.i + 1)) {
      e.push(r(p));
      let d = (p.ruled, p.y0 - n[p.i - 1].y0);
      p.ls.forEach((l) => f.push(eo(l, 0, -d)));
    }
  En(e, f, "Row deleted. Save when done.");
};
document.querySelectorAll("[data-m]").forEach(
  (o) =>
    (o.onclick = () => {
      ((pe = o.dataset.m),
        document
          .querySelectorAll("[data-m]")
          .forEach((n) => n.classList.toggle("on", n === o)),
        (h("#sheet").hidden = !0),
        (h("#rs").hidden = !0),
        j && (qe(), q(Pi())));
    }),
);
var _t = null,
  wr = !0,
  Fn = 1,
  qc,
  Mo = 0,
  id = 1,
  Co = () => h("#pg").offsetWidth,
  ad = () =>
    h("#boxes")
      .querySelectorAll(".gd")
      .forEach((o) => o.remove());
function Ru(o, n, r) {
  _t ||
    !o.isPrimary ||
    (o.preventDefault(),
    (_t = { d: n, l: r, sx: o.pageX, sy: o.pageY, dx: 0, dy: 0, mv: !1 }));
}
function _d() {
  _t && ((_t.d.style.transform = ""), ad(), (_t = null));
}
function sd(o, n, r, e) {
  if ((ad(), !wr)) return [n, r];
  let f = Me / Co(),
    p = o.b,
    d = 7 * f,
    l = d,
    g = d,
    w = 0,
    D = 0,
    I = null,
    E = null,
    N = [p[0] + n, (p[0] + p[2]) / 2 + n, p[2] + n],
    L = [p[1] + r, (p[1] + p[3]) / 2 + r, p[3] + r, o.oy + r];
  for (let R of Ce)
    if (!(R === o || (e && e.has(R)))) {
      for (let H of [R.b[0], (R.b[0] + R.b[2]) / 2, R.b[2]])
        for (let F of N) {
          let V = H - F;
          Math.abs(V) < l && ((l = Math.abs(V)), (w = V), (I = H));
        }
      for (let H of [R.b[1], (R.b[1] + R.b[3]) / 2, R.b[3], R.oy])
        for (let F of L) {
          let V = H - F;
          Math.abs(V) < g && ((g = Math.abs(V)), (D = V), (E = H));
        }
    }
  if (I === null) {
    let R = p[0] + n,
      H = Math.round((R - ne[0]) / 10) * 10 + ne[0],
      F = H - R;
    Math.abs(F) < 5 * f && ((w = F), (I = H));
  }
  if (E === null) {
    let R = o.oy + r,
      H = Math.round((R - ne[1]) / 10) * 10 + ne[1],
      F = H - R;
    Math.abs(F) < 5 * f && ((D = F), (E = H));
  }
  if (I !== null) {
    let R = document.createElement("div");
    ((R.className = "gd v"),
      (R.style.left = ((I - ne[0]) / Me) * 100 + "%"),
      h("#boxes").appendChild(R));
  }
  if (E !== null) {
    let R = document.createElement("div");
    ((R.className = "gd h"),
      (R.style.top = ((E - ne[1]) / Ze) * 100 + "%"),
      h("#boxes").appendChild(R));
  }
  return [n + w, r + D];
}
window.addEventListener("pointermove", (o) => {
  if (!_t) return;
  let n = Me / Co(),
    r = o.pageX - _t.sx,
    e = o.pageY - _t.sy;
  if ((Math.hypot(r, e) > 6 && (_t.mv = !0), !_t.mv)) return;
  let [f, p] = sd(_t.l, r * n, e * n);
  ((_t.dx = f),
    (_t.dy = p),
    (_t.d.style.transform = `translate(${f / n}px,${p / n}px)`));
});
var fd = () => {
  if (!_t) return;
  let o = _t;
  (_d(),
    o.mv &&
      En(
        [vn(o.l)],
        [eo(o.l, o.dx, o.dy)],
        "Moved. Save when done.",
        0,
        [],
        0,
        !1,
        null,
        rr([o.l]),
      ));
};
window.addEventListener("pointerup", fd);
window.addEventListener("pointercancel", fd);
function Si(o) {
  o = Math.max(0.25, Math.min(5, o));
  let n = h("#scr"),
    r = (n.scrollLeft + n.clientWidth / 2) / Math.max(1, n.scrollWidth);
  ((Fn = o),
    (h("#pg").style.width = Fn * 100 + "%"),
    (h("#pg").style.maxWidth = Fn * 900 + "px"),
    (h("#zl").textContent = Math.round(Fn * 100) + "%"),
    (n.scrollLeft = r * n.scrollWidth - n.clientWidth / 2),
    clearTimeout(qc),
    (qc = setTimeout(() => {
      ((bi = Math.min(4.5, 2.5 * Math.max(1, Fn))), j && Ke());
    }, 300)));
}
h("#zi").onclick = () => Si(Fn * 1.5);
h("#zo").onclick = () => Si(Fn / 1.5);
h("#gr").onclick = () => {
  ((wr = !wr), h("#gr").classList.toggle("on", wr), j && qe());
};
var pd = (o) =>
  Math.hypot(
    o.touches[0].clientX - o.touches[1].clientX,
    o.touches[0].clientY - o.touches[1].clientY,
  );
h("#scr").addEventListener(
  "touchstart",
  (o) => {
    o.touches.length === 2 && (_d(), (Mo = pd(o)), (id = Fn));
  },
  { passive: !0 },
);
h("#scr").addEventListener(
  "touchmove",
  (o) => {
    o.touches.length === 2 && Mo && Si((id * pd(o)) / Mo);
  },
  { passive: !0 },
);
h("#scr").addEventListener(
  "touchend",
  (o) => {
    o.touches.length < 2 && (Mo = 0);
  },
  { passive: !0 },
);
h("#del").onclick = () => {
  if (!se) return;
  let o = se.para ? new Set(se.ls) : null;
  En(
    se.para ? se.ls.map((n) => vn(n, o)) : [vn(se)],
    [],
    "Text deleted. Save when done.",
    0,
    [],
    0,
    !1,
    null,
    rr(se.para ? se.ls : [se]),
  );
};
var Kn = !1,
  cd =
    " Some letters weren't in the original font, so the closest matching font was used.",
  Yr = (o, n, r, e, f, p) => Uc(zt, o, n, r, e, f, p);
function Go(o) {
  let n = h("#fam").value,
    r = h("#bd").checked,
    e = h("#it").checked;
  return n === "ORIG" && o
    ? {
        fam: fm(o.f || (o.ls && o.ls[0] && o.ls[0].f), o.fam),
        bold: r,
        it: e,
        fo: !!r == !!o.bold && !!e == !!o.it ? o.fo : null,
      }
    : { fam: n === "ORIG" ? "Helv" : n, bold: r, it: e, fo: null };
}
function dd(o, n, r, e, f, p, d) {
  let l = [];
  for (let g of o.split(`
`)) {
    let w = "";
    for (let D of g.split(" ")) {
      let I = w ? w + " " + D : D;
      w && Yr(I, r, e, f, p, d) > n ? (l.push(w), (w = D)) : (w = I);
    }
    l.push(w);
  }
  return l.join(`
`);
}
var ud = () => (se ? se.ox : Zr ? Zr[0] : 0),
  Au = () => Math.max(40, ne[2] - 18 - ud());
function Xc() {
  let o = Go(se),
    n = parseFloat(h("#sz").value) || 12,
    r = 0;
  try {
    for (let p of h("#tx").value.split(`
`))
      r = Math.max(r, Yr(p, o.fam, o.bold, o.it, n, o.fo));
  } catch {}
  let e = ud() + r - (ne[2] - 18),
    f = h("#wm");
  e > 0
    ? ((f.hidden = !1),
      (f.textContent = h("#wr").checked
        ? `Wider than the page by ${Math.round(e)} pt \u2013 will wrap onto extra lines.`
        : `Wider than the page by ${Math.round(e)} pt \u2013 the end will be cut off.`))
    : (f.hidden = !0);
}
["#tx", "#sz", "#fam", "#bd", "#it", "#wr"].forEach((o) => {
  ((h(o).oninput = Xc), (h(o).onchange = Xc));
});
var Lu = h("#apply").onclick;
h("#apply").onclick = () => {
  if (se && se.para) return Nu();
  if (h("#wr").checked) {
    let o = Go(se),
      n = parseFloat(h("#sz").value) || 12;
    try {
      h("#tx").value = dd(h("#tx").value, (window.__inlFmt && window.__inlFmt.width) || Au(), o.fam, o.bold, o.it, n, o.fo);
    } catch {}
  }
  Lu();
};
var ld = [];
function Mu() {
  let o = new Set(Yt.flatMap((e) => e.flatMap((f) => f.ls))),
    n = [],
    r = (e, f) =>
      Math.abs(e.s - f.s) < 0.4 && e.f === f.f && Qr(e.col) === Qr(f.col);
  for (let e of Ce.filter((f) => !o.has(f)).sort(
    (f, p) => f.oy - p.oy || f.ox - p.ox,
  )) {
    let f = null,
      p = 1e9;
    for (let d of n) {
      let l = d.ls[d.ls.length - 1],
        g = e.oy - l.oy;
      g > 0.9 * e.s &&
        g < 1.9 * e.s &&
        r(l, e) &&
        Math.abs(l.ox - e.ox) < 3 &&
        (!d.lead || Math.abs(g - d.lead) < 0.25 * e.s) &&
        g < p &&
        ((f = d), (p = g));
    }
    f ? (f.ls.push(e), (f.lead = p)) : n.push({ ls: [e] });
  }
  ld = n.map((e) => {
    let f = e.ls[0],
      p = [
        Math.min(...e.ls.map((d) => d.b[0])),
        Math.min(...e.ls.map((d) => d.b[1])),
        Math.max(...e.ls.map((d) => d.b[2])),
        Math.max(...e.ls.map((d) => d.b[3])),
      ];
    return {
      para: !0,
      ls: e.ls,
      ox: f.ox,
      oy: f.oy,
      w: p[2] - f.ox,
      lead: e.lead || f.s * 1.2,
      s: f.s,
      fam: f.fam,
      fo: f.fo,
      bold: f.bold,
      it: f.it,
      col: f.col,
      t: e.ls.map((d) => d.t.trim()).join(" "),
      b: p,
    };
  });
}
function ju(o) {
  ((se = o),
    (h("#tx").value = o.t),
    (h("#sz").value = Math.round(o.s * 10) / 10),
    (h("#fam").value = o.fo ? "ORIG" : o.fam),
    (h("#bd").checked = o.bold),
    (h("#it").checked = !!o.it),
    (h("#ul").checked = o.ls.every((n) => n.ulr)),
    (h("#cl").value = Qr(o.col)),
    (h("#del").hidden = !1),
    (h("#wm").hidden = !0),
    (h("#sheet").hidden = !1),
    h("#tx").focus(),
    inlOpen("para"));
}
function Nu() {
  let o = se,
    n = Go(o),
    r = n.fam,
    e = n.bold,
    f = n.it,
    p = parseFloat(h("#sz").value) || o.s,
    d = h("#cl").value,
    l = [1, 3, 5].map((D) => parseInt(d.substr(D, 2), 16) / 255),
    g = h("#tx").value,
    X = window.__inlFmt || {},
    BW = X.width || o.w;
  try {
    g = dd(g, BW, r, e, f, p, n.fo);
  } catch {}
  let w = new Set(o.ls);
  En(
    o.ls.map((D) => vn(D, w)),
    [
      {
        ox: o.ox,
        oy: o.oy,
        txt: g,
        size: p,
        col: l,
        fam: r,
        fo: n.fo,
        bold: e,
        it: f,
        ul: h("#ul").checked,
        lead: X.spacing ? p * X.spacing : (o.lead * p) / o.s,
        runs: X.runs ? fmtRuns(null, X.runs, { size: p, col: l, fam: r, fo: n.fo, bold: e, it: f, ul: h("#ul").checked }, g) : null,
        align: X.align || "left",
        boxW: BW,
      },
    ],
    "Paragraph updated. Save when done.",
    0,
    [],
    0,
    !1,
    null,
    rr(o.ls),
  );
}
var St = [],
  xr = 0,
  hd = () => {
    const pr = window.__findRe, ww = h("#fww") && h("#fww").checked;
    let src = pr || h("#fq").value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    ww && !pr && (src = "(?<![\\p{L}\\p{N}_])" + src + "(?![\\p{L}\\p{N}_])");
    return new RegExp(src, (h("#fcase").checked || pr ? "g" : "gi") + "u");
  };
function tr() {
  if (((St = []), (xr = 0), !h("#fq").value || !j))
    return ((h("#fc").textContent = ""), 0);
  let n = 0;
  for (let r = 0; r < j.countPages(); r++)
    (r === ue ? Ce : Ei(j.loadPage(r))).forEach((f, p) => {
      let d = (f.t.match(hd()) || []).length;
      d && (St.push({ p: r, k: p }), (n += d));
    });
  return (
    (h("#fc").textContent = n
      ? `${n} match${n > 1 ? "es" : ""} on ${new Set(St.map((r) => r.p)).size} page(s)`
      : "No matches"),
    n
  );
}
function md() {
  if (!St.length) return;
  let o = St[xr];
  o.p !== ue ? ((ue = o.p), Ke()) : qe();
  let n = document.querySelector(".bx.act");
  n && n.scrollIntoView({ block: "center", inline: "center" });
}
function gd(o) {
  if (o.length)
    try {
      ((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []), (Kn = !1));
      let n = h("#fr").value,
        r = {};
      o.forEach((e) => (r[e.p] ??= []).push(e.k));
      for (let e in r) {
        let f = j.loadPage(+e),
          p = Ei(f),
          d = r[e],
          l = [];
        Od(p, Sd(f).hr);
        let g = Fi(
          f,
          d.map((w) => vn(p[w], null, p)),
        );
        for (let w of d)
          (f.createAnnotation("Redact").setRect(vn(p[w], null, p)),
            l.push(
              (() => {
                const nt = p[w].t.replace(hd(), () => n).trimEnd();
                return { ...eo(p[w], 0, 0), txt: nt, runs: runsFor(p[w], nt) };
              })(),
            ));
        (f.applyRedactions(!1, 0, 0), g.length && ko(zt, j, f, g, []));
        {
          let w = rr(d.map((D) => p[D]));
          if (w.length) {
            for (let D of w) f.createAnnotation("Redact").setRect(D);
            f.applyRedactions(!1, 0, 2, 1);
          }
        }
        for (let w of l) (br(zt, j, f, w), w.fell && (Kn = !0));
      }
      (Ke(),
        tr(),
        qe(),
        q(`Replaced in ${o.length} line(s). Save when done.` + (Kn ? cd : "")));
    } catch (n) {
      (Le.pop(), Ke(), q("Replace failed: " + n.message));
    }
}
h("#ffind").onclick = () => {
  (tr(), md());
};
h("#fnext").onclick = () => {
  (St.length ? (xr = (xr + 1) % St.length) : tr(), md());
};
h("#frep").onclick = () => {
  (St.length || tr(), St.length && gd([St[xr]]));
};
h("#fall").onclick = () => {
  (tr(), gd(St.slice()));
};
h("#fq").oninput = () => {
  (tr(), pe === "find" && j && qe());
};
var Vt = null,
  bd = null;
h("#pg").addEventListener("pointerdown", (o) => {
  if (pe !== "redact" || !j || _t) return;
  let n = h("#pg").getBoundingClientRect(),
    r = document.createElement("div");
  ((r.className = "rd"),
    h("#boxes").appendChild(r),
    (Vt = {
      x: o.clientX - n.left,
      y: o.clientY - n.top,
      d: r,
      w: n.width,
      h: n.height,
    }),
    h("#pg").setPointerCapture(o.pointerId));
});
h("#pg").addEventListener("pointermove", (o) => {
  if (!Vt) return;
  let n = h("#pg").getBoundingClientRect(),
    r = o.clientX - n.left,
    e = o.clientY - n.top;
  ((Vt.x1 = r), (Vt.y1 = e));
  let f = Vt.d.style;
  ((f.left = Math.min(Vt.x, r) + "px"),
    (f.top = Math.min(Vt.y, e) + "px"),
    (f.width = Math.abs(r - Vt.x) + "px"),
    (f.height = Math.abs(e - Vt.y) + "px"));
});
h("#pg").addEventListener("pointerup", (o) => {
  if (!Vt) return;
  let n = Vt;
  if (
    ((Vt = null),
    n.x1 === void 0 || Math.abs(n.x1 - n.x) < 5 || Math.abs(n.y1 - n.y) < 5)
  ) {
    n.d.remove();
    return;
  }
  let r = (p, d) => [ne[0] + (p / n.w) * Me, ne[1] + (d / n.h) * Ze],
    e = r(Math.min(n.x, n.x1), Math.min(n.y, n.y1)),
    f = r(Math.max(n.x, n.x1), Math.max(n.y, n.y1));
  ((bd = [e[0], e[1], f[0], f[1]]), (h("#rdp").hidden = !1));
});
h("#rdc").onclick = () => {
  ((h("#rdp").hidden = !0), qe());
};
h("#rda").onclick = () => {
  (En(
    [bd],
    [],
    "Area removed. Save when done.",
    h("#rla").checked ? 2 : 0,
    [],
    h("#rim").checked ? 1 : 0,
    h("#rbk").checked,
  ),
    (h("#rdp").hidden = !0));
};
Object.assign(er, {
  para: "Tap a paragraph to edit it as one block",
  redact: "Drag a box over what you want to remove",
  find: "Type what to find, then tap Find",
});
document.querySelectorAll("[data-m]").forEach((o) =>
  o.addEventListener("click", () => {
    ((h("#fs").hidden = pe !== "find"),
      (h("#rdp").hidden = !0),
      pe === "find" && j && (tr(), qe()));
  }),
);
var Zn = (o) => (o.ruled ? o.y1 - o.y0 : o.pitch || o.y1 - o.y0);
function to(o, n, r, e, f) {
  let p = o[0].tm,
    d = o[o.length - 1],
    l = p.ruled,
    g = l ? p.bottom : d.y1,
    w = o.length,
    D,
    I = g + (l ? 0.9 : 0);
  e != null
    ? (D = l ? p.top - 1.2 : o[0].y0)
    : (D = r < w ? o[r].y0 + (l ? 1.5 : 0) : d.y1 - (l ? 1.2 : 0));
  let E = new Set();
  (e != null ? o : o.slice(r)).forEach((v) => v.ls.forEach(($) => E.add($)));
  for (let v of Ce)
    E.has(v) ||
      v.b[2] <= p.x0 - 1 ||
      v.b[0] >= p.x1 + 1 ||
      (v.b[1] < D && v.b[3] > D && (D = v.b[3] + 0.3),
      v.b[1] < I && v.b[3] > I && (I = v.b[1] - 0.3));
  let N = p.cols,
    L = e != null ? N[e + 1].x - N[e].x : 0,
    R = N.length,
    H = (v) =>
      e == null || v <= N[e].x ? v : v >= N[e + 1].x ? v - L : N[e].x,
    F = (v) => {
      let $ = (v.b[0] + v.b[2]) / 2;
      for (let le = 0; le < R - 1; le++)
        if ($ >= N[le].x && $ < N[le + 1].x) return le;
      return -1;
    },
    V = e != null ? o[0].y0 : r < w ? o[r].y0 : d.y1,
    W = [],
    O = [],
    A = [],
    C = 0;
  n.forEach((v, $) => {
    if (e == null && $ < r) {
      ((v.y0 = v.src.y0), (v.y1 = v.src.y1));
      return;
    }
    if (((v.y0 = V), (v.y1 = V + v.h), (V = v.y1), !v.src)) return;
    let le = v.y0 - v.src.y0;
    for (let Ue of v.src.ls) {
      let Ge = 0;
      if (e != null) {
        let Kt = F(Ue);
        if (Kt === e) continue;
        Kt > e && (Ge = -L);
      }
      W.push(eo(Ue, Ge, le));
    }
    if (l)
      for (let Ue of p.fills) {
        if (Ue.y1 <= v.src.y0 + 0.5 || Ue.y0 >= v.src.y1 - 0.5) continue;
        let Ge = H(Ue.x0),
          Kt = H(Ue.x1);
        Kt - Ge < 0.5 ||
          O.push({
            x0: Ge,
            x1: Kt,
            y0: Math.max(Ue.y0, v.src.y0) + le,
            y1: Math.min(Ue.y1, v.src.y1) + le,
            c: Ue.c,
          });
      }
  });
  let ae = n.length ? n[n.length - 1].y1 : p.top;
  if (l) {
    if (p.rules[0] && !o[0].virt) {
      let v = p.rules[0];
      A.push({ x0: H(v.a), y0: v.y, x1: H(v.b), y1: v.y, w: v.w, c: v.c });
    }
    (n.forEach((v, $) => {
      if ($ < C) return;
      let le =
        (v.src && v.src.rb) ||
        (n[$ - 1] && n[$ - 1].src && n[$ - 1].src.rb) ||
        p.rules[1] ||
        p.rules[0];
      A.push({
        x0: H(le.a),
        y0: v.y1,
        x1: H(le.b),
        y1: v.y1,
        w: le.w,
        c: le.c,
      });
    }),
      N.forEach((v, $) => {
        if (e != null && $ === e + 1 && e + 1 < R - 1) return;
        let le = e != null && $ === e && e + 1 === R - 1 ? N[R - 1] : v,
          Ue = H(v.x);
        A.push({ x0: Ue, y0: p.top, x1: Ue, y1: ae, w: le.w, c: le.c });
      }));
  }
  En(
    [[p.x0 - 2, D, p.x1 + 2, Math.max(I, D + 1)]],
    W,
    f,
    l ? 2 : 0,
    [],
    0,
    !1,
    { fills: O, segs: A },
    rr([...E]),
  );
}
// ---- v23: add a column (left/right of the clicked one) or merge a cell with the one on its right
function tableEdit(o, kind, c, ri) {
  const p = o[0].tm, l = p.ruled, N = p.cols, Rn = N.length;
  if (!l || !N || Rn < 2) { q("Columns can be changed only in tables with borders"); return; }
  const F = (v) => { const m = (v.b[0] + v.b[2]) / 2; for (let k = 0; k < Rn - 1; k++) if (m >= N[k].x && m < N[k + 1].x) return k; return -1; };
  let D = p.top - 1.2, I = p.bottom + 0.9;
  const E = new Set(); o.forEach((v) => v.ls.forEach((x) => E.add(x)));
  for (const v of Ce) E.has(v) || v.b[2] <= p.x0 - 1 || v.b[0] >= p.x1 + 1 || (v.b[1] < D && v.b[3] > D && (D = v.b[3] + 0.3), v.b[1] < I && v.b[3] > I && (I = v.b[1] - 0.3));
  // column insert geometry
  let b = -1, S = 0, steal = 0, X = 0, Lw = 0;
  if (kind === "addcol") {
    b = c.side === "left" ? c.j : c.j + 1;
    const wc = N[c.j + 1].x - N[c.j].x;
    let right = ne[2] - 18;
    for (const v of Ce) E.has(v) || v.b[3] < p.top || v.b[1] > p.bottom || v.b[0] < p.x1 - 1 || (right = Math.min(right, v.b[0] - 4));
    const avail = Math.max(0, right - p.x1);
    Lw = Math.max(30, wc);
    S = Math.min(Lw, avail);
    if (b >= 1) {
      let tmax = N[b - 1].x;
      for (const r0 of o) for (const v of r0.ls) F(v) === b - 1 && (tmax = Math.max(tmax, v.b[2]));
      const free = Math.max(0, N[b].x - tmax - 4);
      steal = Math.min(free, Lw - S);
    }
    Lw = S + steal;
    if (Lw < 18) { q("There's no room on the page for another column. Delete a column or make one narrower first."); return; }
    X = N[b].x - steal;
  }
  const T = kind === "addcol" ? N[b].x - 0.01 : 1e9, H = (v) => (v >= T ? v + S : v);
  const W = [], O = [], A = [];
  for (const r0 of o) for (const v of r0.ls) W.push(eo(v, kind === "addcol" && (v.b[0] + v.b[2]) / 2 >= N[b].x ? S : 0, 0));
  for (const f of p.fills) {
    const x0 = H(f.x0), x1 = H(f.x1);
    O.push({ x0, x1, y0: f.y0, y1: f.y1, c: f.c });
    // a fill that covers just the neighbouring column is copied into the new column
    if (kind === "addcol" && b >= 1 && Math.abs(f.x0 - N[b - 1].x) < 2 && Math.abs(f.x1 - N[b].x) < 2) O.push({ x0: X, x1: X + Lw, y0: f.y0, y1: f.y1, c: f.c });
  }
  if (p.rules[0] && !o[0].virt) { const v = p.rules[0]; A.push({ x0: H(v.a), y0: v.y, x1: H(v.b), y1: v.y, w: v.w, c: v.c }); }
  o.forEach((v, k) => { const le = v.rb || (o[k - 1] && o[k - 1].rb) || p.rules[1] || p.rules[0]; A.push({ x0: H(le.a), y0: v.y1, x1: H(le.b), y1: v.y1, w: le.w, c: le.c }); });
  const bot = o[o.length - 1].y1;
  N.forEach((v, k) => {
    const x = H(v.x);
    if (kind === "merge" && k === c + 1) {
      // vertical line between the two cells: leave a gap for this row only
      const row = o[ri];
      row.y0 > p.top + 0.5 && A.push({ x0: x, y0: p.top, x1: x, y1: row.y0, w: v.w, c: v.c });
      row.y1 < bot - 0.5 && A.push({ x0: x, y0: row.y1, x1: x, y1: bot, w: v.w, c: v.c });
      return;
    }
    A.push({ x0: x, y0: p.top, x1: x, y1: bot, w: v.w, c: v.c });
  });
  if (kind === "addcol") { const st0 = N[Math.min(b, Rn - 1)]; A.push({ x0: X, y0: p.top, x1: X, y1: bot, w: st0.w, c: st0.c }); }
  En([[p.x0 - 2, D, p.x1 + 2, Math.max(I, D + 1)]], W, kind === "addcol" ? "Column added. Click a cell's empty space to type in it. Save when done." : "Cells merged. Save when done.", 2, [], 0, !1, { fills: O, segs: A }, rr([...E]));
}
h("#rcl").onclick = () => { const c = window.__rowCol; c && ((h("#rs").hidden = !0), tableEdit(c.t, "addcol", { j: c.j, side: "left" })); };
h("#rcr").onclick = () => { const c = window.__rowCol; c && ((h("#rs").hidden = !0), tableEdit(c.t, "addcol", { j: c.j, side: "right" })); };
h("#rmg").onclick = () => { const c = window.__rowCol; c && Pt && ((h("#rs").hidden = !0), tableEdit(c.t, "merge", c.j, Pt.i)); };
function Fu(o, n) {
  ((yd = { t: o, j: n }),
    (h("#ct").textContent = "Delete this column?"),
    (h("#cs").hidden = !1));
}
var yd = null;
h("#ccancel").onclick = () => {
  h("#cs").hidden = !0;
};
h("#rcol").onclick = () => {
  window.__rowCol && ((yd = window.__rowCol), (h("#rs").hidden = !0), h("#cdel").onclick());
};
h("#cdel").onclick = () => {
  let { t: o, j: n } = yd;
  to(
    o,
    o.map((r) => ({ src: r, h: Zn(r) })),
    0,
    n,
    "Column deleted. Save when done.",
  );
};
var Oi = () => Yt[Pt.tb];
h("#radd").onclick = () => {
  let o = Oi(),
    n = Pt,
    r = o.map((e) => ({ src: e, h: Zn(e) }));
  (r.splice(n.i + 1, 0, { src: null, h: Zn(n) }),
    to(o, r, n.i + 1, null, "Row added. Save when done."));
};
h("#rdup").onclick = () => {
  let o = Oi(),
    n = Pt,
    r = o.map((e) => ({ src: e, h: Zn(e) }));
  (r.splice(n.i + 1, 0, { src: n, h: Zn(n) }),
    to(o, r, n.i + 1, null, "Row duplicated. Save when done."));
};
var wd = (o) => {
  let n = Oi(),
    r = Pt,
    e = r.i + o;
  if (e < 0 || e >= n.length) {
    (q("Can't move further"), (h("#rs").hidden = !0));
    return;
  }
  let f = n.map((p) => ({ src: p, h: Zn(p) }));
  (([f[r.i], f[e]] = [f[e], f[r.i]]),
    to(n, f, Math.min(r.i, e), null, "Row moved. Save when done."));
};
h("#rup").onclick = () => wd(-1);
h("#rdn").onclick = () => wd(1);
Object.assign(er, { cols: "Tap a table column to delete it" });
document.querySelectorAll("[data-m]").forEach((o) =>
  o.addEventListener("click", () => {
    h("#cs").hidden = !0;
  }),
);
var Rt = [],
  Ve = null,
  Xn = null,
  Bu = (o) => {
    let n = [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ].map(([r, e]) => [o[0] * r + o[2] * e + o[4], o[1] * r + o[3] * e + o[5]]);
    return [
      Math.min(...n.map((r) => r[0])),
      Math.min(...n.map((r) => r[1])),
      Math.max(...n.map((r) => r[0])),
      Math.max(...n.map((r) => r[1])),
    ];
  };
function ki(o) {
  let n = [];
  return (
    o.run(
      new ie({
        fillImage(r, e) {
          n.push({ img: r, m: [...e], w: r.getWidth(), h: r.getHeight() });
        },
      }),
      dt.identity,
    ),
    n
  );
}
function Cu(o, n) {
  let r = o.style;
  ((r.left = ((n[0] - ne[0]) / Me) * 100 + "%"),
    (r.top = ((n[1] - ne[1]) / Ze) * 100 + "%"),
    (r.width = ((n[2] - n[0]) / Me) * 100 + "%"),
    (r.height = ((n[3] - n[1]) / Ze) * 100 + "%"));
}
function Dd(o) {
  ((Ve = { k: o, pi: ue, r0: [...Rt[o].r], r: [...Rt[o].r] }),
    qe(),
    no(),
    q("Drag to move, drag a corner to resize, then Apply"));
}
function no() {
  ((h("#ip").hidden = pe !== "img"),
    (h("#ip0").hidden = !!Ve),
    (h("#ip1").hidden = !Ve));
}
window.addEventListener("pointermove", (o) => {
  if (!Xn || !Ve) return;
  let n = Me / Co(),
    r = (o.pageX - Xn.sx) * n,
    e = (o.pageY - Xn.sy) * n,
    [f, p, d, l] = Ve.r0;
  if (Xn.c === "move") {
    if (((f += r), (d += r), (p += e), (l += e), wr)) {
      let g = Math.round((f - ne[0]) / 10) * 10 + ne[0] - f,
        w = Math.round((p - ne[1]) / 10) * 10 + ne[1] - p;
      (Math.abs(g) < 5 * n && ((f += g), (d += g)),
        Math.abs(w) < 5 * n && ((p += w), (l += w)));
    }
  } else {
    let g = (d - f) / (l - p),
      w = Xn.c;
    if (
      (w.includes("e") && (d += r),
      w.includes("w") && (f += r),
      w.includes("s") && (l += e),
      w.includes("n") && (p += e),
      d - f < 8 && (w.includes("w") ? (f = d - 8) : (d = f + 8)),
      h("#ilk").checked)
    ) {
      let D = (d - f) / g;
      w.includes("n") ? (p = l - D) : (l = p + D);
    } else l - p < 8 && (w.includes("n") ? (p = l - 8) : (l = p + 8));
  }
  ((Ve.r = [f, p, d, l]), Cu(Ve.el, Ve.r));
});
window.addEventListener("pointerup", () => {
  Xn = null;
});
function Ho(o, n) {
  try {
    ((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []), o(j.loadPage(ue)), (Ve = null), Ke(), q(n));
  } catch (r) {
    (Le.pop(), Ke(), q("Image edit failed: " + r.message));
  }
}
function Ri(o, n) {
  let r = o.createAnnotation("Redact"),
    e = Math.max(1, Math.min(n[2] - n[0], n[3] - n[1]) * 0.15);
  (r.setRect([n[0] + e, n[1] + e, n[2] - e, n[3] - e]),
    o.applyRedactions(!1, 1, 0, 1));
}
function Uo(o, n) {
  let r = o.getObject(),
    e = r.getInheritable("Resources");
  (!e || e.isNull()) && ((e = j.newDictionary()), r.put("Resources", e));
  let f = e.get("XObject");
  (!f || f.isNull()) && ((f = j.newDictionary()), e.put("XObject", f));
  let p = "ImE" + Math.floor(Math.random() * 1e6);
  return (f.put(p, n), p);
}
function Wo(o, n, r) {
  let e = o.getObject(),
    f = [1, 0, 0, -1, 0, 1],
    p = dt.invert(o.getTransform()),
    d = dt.concat(dt.concat(f, r), p),
    l = j.addStream(
      `q ${d.map((w) => +w.toFixed(5)).join(" ")} cm /${n} Do Q
`,
      j.newDictionary(),
    ),
    g = e.get("Contents");
  if (g && g.isArray()) g.push(l);
  else {
    let w = j.newArray();
    (g && !g.isNull() && w.push(g), w.push(l), e.put("Contents", w));
  }
}
var xd = (o, n, r) => {
  let e = (r[2] - r[0]) / (n[2] - n[0]),
    f = (r[3] - r[1]) / (n[3] - n[1]);
  return dt.concat(o, [e, 0, 0, f, r[0] - n[0] * e, r[1] - n[1] * f]);
};
h("#iok").onclick = () => {
  let o = Ve;
  if (!o.r.some((r, e) => Math.abs(r - o.r0[e]) > 0.3)) {
    ((Ve = null), qe(), no());
    return;
  }
  Ho((r) => {
    let e = ki(r)[o.k],
      f = j.addImage(e.img),
      p = xd(e.m, o.r0, o.r);
    (Ri(r, o.r0), Wo(r, Uo(r, f), p));
  }, "Image updated. Save when done.");
};
h("#icancel").onclick = () => {
  ((Ve = null), qe(), no(), q(Pi()));
};
h("#idel").onclick = () => {
  let o = Ve;
  Ho((n) => Ri(n, o.r0), "Image deleted. Save when done.");
};
var jo = "add";
h("#irep").onclick = () => {
  ((jo = "rep"), h("#ifile").click());
};
h("#iadd").onclick = () => {
  ((jo = "add"), h("#ifile").click());
};
h("#ifile").onchange = async (o) => {
  let n = o.target.files[0];
  if (((o.target.value = ""), !n)) return;
  let r = new Uint8Array(await n.arrayBuffer()),
    e;
  try {
    e = new it(r);
  } catch {
    q("Can't read that image");
    return;
  }
  let f = e.getWidth(),
    p = e.getHeight(),
    d = Ve;
  Ho(
    (l) => {
      let g;
      if (jo === "rep" && d) {
        let w = d.r[2] - d.r[0],
          D = d.r[3] - d.r[1],
          I = Math.min(w / f, D / p),
          E = f * I,
          N = p * I,
          L = (d.r[0] + d.r[2]) / 2,
          R = (d.r[1] + d.r[3]) / 2;
        ((g = [L - E / 2, R - N / 2, L + E / 2, R + N / 2]), Ri(l, d.r0));
      } else {
        let w = Math.min(200, Me * 0.4),
          D = (w * p) / f,
          I = ne[0] + (Me - w) / 2,
          E = ne[1] + (Ze - D) / 2;
        g = [I, E, I + w, E + D];
      }
      Wo(l, Uo(l, j.addImage(e)), [g[2] - g[0], 0, 0, g[3] - g[1], g[0], g[1]]);
    },
    jo === "rep"
      ? "Image replaced. Save when done."
      : "Image added in the middle of the page. Select it to move or resize.",
  );
};
Object.assign(er, { img: "Tap an image to select it, or Add image" });
document.querySelectorAll("[data-m]").forEach((o) =>
  o.addEventListener("click", () => {
    (pe !== "img" && (Ve = null), no());
  }),
);
var Be = new Set(),
  Yc = -1,
  Jt = null,
  Tr = !1,
  Ao = {},
  qt = null,
  Td = (o) => (o[0] === "t" ? Gn(Ce[+o.slice(1)]) : Rt[+o.slice(1)].r),
  Gu = () => {
    let o = [...Be].map(Td);
    return [
      Math.min(...o.map((n) => n[0])),
      Math.min(...o.map((n) => n[1])),
      Math.max(...o.map((n) => n[2])),
      Math.max(...o.map((n) => n[3])),
    ];
  };
function Id() {
  ((h("#sp").hidden = pe !== "select"),
    (h("#sc").textContent = Be.size + " selected"),
    h("#smqb").classList.toggle("on", Tr));
}
function Kc(o, n) {
  ((o.style.pointerEvents = Tr ? "none" : "auto"),
    (o.onpointerdown = (r) => {
      (r.preventDefault(),
        (Jt = { k: n, sx: r.pageX, sy: r.pageY, mv: !1, dx: 0, dy: 0 }));
    }));
}
function Hu() {
  ((Ao = {}),
    Rt.forEach((o, n) => {
      let r = "i" + n,
        e = rn(o.r, "ib" + (Be.has(r) ? " sel" : ""));
      ((Ao[r] = e), Kc(e, r));
    }),
    Ce.forEach((o, n) => {
      let r = "t" + n,
        e = rn(Gn(o), "bx" + (Be.has(r) ? " sel" : ""));
      ((Ao[r] = e), Kc(e, r));
    }),
    Id());
}
window.addEventListener("pointermove", (o) => {
  if (!Jt) return;
  let n = Me / Co(),
    r = o.pageX - Jt.sx,
    e = o.pageY - Jt.sy;
  if ((Math.hypot(r, e) > 6 && (Jt.mv = !0), !Jt.mv || !Be.has(Jt.k))) return;
  let f = Gu(),
    p = new Set(
      [...Be].filter((g) => g[0] === "t").map((g) => Ce[+g.slice(1)]),
    ),
    [d, l] = sd({ b: f, oy: f[3] }, r * n, e * n, p);
  ((Jt.dx = d), (Jt.dy = l));
  for (let g of Be) Ao[g].style.transform = `translate(${d / n}px,${l / n}px)`;
});
window.addEventListener("pointerup", () => {
  if (!Jt) return;
  let o = Jt;
  if (((Jt = null), !o.mv)) {
    (Be.has(o.k) ? Be.delete(o.k) : Be.add(o.k), qe());
    return;
  }
  if (Be.has(o.k) && (Math.abs(o.dx) > 0.01 || Math.abs(o.dy) > 0.01)) {
    let n = new Map();
    for (let r of Be) n.set(r, [o.dx, o.dy]);
    $o(n, "Moved selection. Save when done.");
  } else qe();
});
function $o(o, n) {
  try {
    ((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []));
    let r = j.loadPage(ue),
      e = [],
      f = [];
    for (let [D, I] of o) (D[0] === "t" ? e : f).push([+D.slice(1), I]);
    let p = e.map(([D]) => Ce[D]),
      d = new Set(p),
      l = f.length ? ki(r) : [],
      g = new Map(),
      w =
        Kr && p.length
          ? Fi(
              r,
              p.map((D) => vn(D, d)),
            )
          : [];
    for (let [D, I] of f) I && g.set(D, j.addImage(l[D].img));
    if (e.length) {
      for (let I of p) r.createAnnotation("Redact").setRect(vn(I, d));
      r.applyRedactions(!1, 0, 0, 0);
      let D = rr(p);
      if (D.length) {
        for (let I of D) r.createAnnotation("Redact").setRect(I);
        r.applyRedactions(!1, 0, 2, 1);
      }
    }
    if ((w.length && ko(zt, j, r, w, []), f.length)) {
      for (let [D] of f) {
        let I = Rt[D].r,
          E = Math.max(1, Math.min(I[2] - I[0], I[3] - I[1]) * 0.15);
        r.createAnnotation("Redact").setRect([
          I[0] + E,
          I[1] + E,
          I[2] - E,
          I[3] - E,
        ]);
      }
      r.applyRedactions(!1, 1, 0, 1);
    }
    for (let [D, I] of e)
      if (I) {
        let E = { ...eo(Ce[D], I[0], I[1]) };
        (br(zt, j, r, E), E.fell && (Kn = !0));
      }
    for (let [D, I] of f)
      if (I) {
        let E = Rt[D],
          N = [E.r[0] + I[0], E.r[1] + I[1], E.r[2] + I[0], E.r[3] + I[1]];
        Wo(r, Uo(r, g.get(D)), xd(l[D].m, E.r, N));
      }
    ((Be = new Set()), Ke(), q(n));
  } catch (r) {
    (Le.pop(), (Be = new Set()), Ke(), q("Failed: " + r.message));
  }
}
var vd = () => [...Be].map((o) => [o, Td(o)]);
function Uu(o) {
  let n = vd();
  if (n.length < 1) {
    q("Select something first");
    return;
  }
  let r = Math.min(...n.map(([, l]) => l[0])),
    e = Math.max(...n.map(([, l]) => l[2])),
    f = Math.min(...n.map(([, l]) => l[1])),
    p = Math.max(...n.map(([, l]) => l[3])),
    d = new Map();
  if (n.length === 1) {
    // one item: align it to the page. Centre/middle use the page; left/right/top/bottom use the page's text margins
    const pa = (ne[2] - ne[0]) * (ne[3] - ne[1]),
      all = [...Ce.map((l, i) => ["t" + i, Gn(l)]), ...Rt.map((o, i) => ["i" + i, o.r]).filter(([, b]) => (b[2] - b[0]) * (b[3] - b[1]) < 0.6 * pa)].filter(([k]) => k !== n[0][0]).map(([, b]) => b),
      M = 36;
    ((r = all.length ? Math.min(...all.map((b) => b[0])) : ne[0] + M),
      (e = all.length ? Math.max(...all.map((b) => b[2])) : ne[2] - M),
      (f = all.length ? Math.min(...all.map((b) => b[1])) : ne[1] + M),
      (p = all.length ? Math.max(...all.map((b) => b[3])) : ne[3] - M));
    (o === "c" && ((r = ne[0]), (e = ne[2])), o === "m" && ((f = ne[1]), (p = ne[3])));
  }
  for (let [l, g] of n) {
    let w = 0,
      D = 0;
    (o === "l" && (w = r - g[0]),
      o === "r" && (w = e - g[2]),
      o === "c" && (w = (r + e) / 2 - (g[0] + g[2]) / 2),
      o === "t" && (D = f - g[1]),
      o === "b" && (D = p - g[3]),
      o === "m" && (D = (f + p) / 2 - (g[1] + g[3]) / 2),
      d.set(l, [w, D]));
  }
  const want = [...d].map(([k, v]) => itemDesc(k, v[0], v[1]));
  (a1 => (a1 = pe === "select"), $o(d, n.length === 1 ? "Aligned to the page. Save when done." : "Aligned. Save when done."), pe === "select" && reselect(want));
}
function Qc(o) {
  let n = vd();
  if (n.length < 3) {
    q("Space evenly needs 3 or more items. To centre one item on the page, use Centre or Middle.");
    return;
  }
  let r = o === "h" ? 0 : 1,
    e = r + 2;
  n.sort((D, I) => D[1][r] - I[1][r]);
  let f = n[0][1][r],
    p = Math.max(...n.map(([, D]) => D[e])),
    d = n.reduce((D, [, I]) => D + (I[e] - I[r]), 0),
    l = (p - f - d) / (n.length - 1),
    g = f,
    w = new Map();
  for (let [D, I] of n) {
    let E = g - I[r];
    (w.set(D, o === "h" ? [E, 0] : [0, E]), (g += I[e] - I[r] + l));
  }
  $o(w, "Spaced evenly. Save when done.");
}
document.querySelectorAll("#sp [data-a]").forEach(
  (o) =>
    (o.onclick = () => {
      let n = o.dataset.a;
      n === "dh" ? Qc("h") : n === "dv" ? Qc("v") : Uu(n);
    }),
);
h("#sdel").onclick = () => {
  if (!Be.size) return;
  let o = new Map();
  for (let n of Be) o.set(n, null);
  $o(o, "Deleted selection. Save when done.");
};
h("#sclr").onclick = () => {
  ((Be = new Set()), qe());
};
h("#sall").onclick = () => {
  ((Be = new Set([...Ce.map((o, n) => "t" + n), ...Rt.map((o, n) => "i" + n)])),
    qe());
};
h("#smqb").onclick = () => {
  ((Tr = !Tr), qe());
};
h("#pg").addEventListener("pointerdown", (o) => {
  if (pe !== "select" || !Tr || !j) return;
  let n = h("#pg").getBoundingClientRect(),
    r = document.createElement("div");
  ((r.className = "rd"),
    h("#boxes").appendChild(r),
    (qt = {
      x: o.clientX - n.left,
      y: o.clientY - n.top,
      d: r,
      w: n.width,
      h: n.height,
    }),
    h("#pg").setPointerCapture(o.pointerId));
});
h("#pg").addEventListener("pointermove", (o) => {
  if (!qt) return;
  let n = h("#pg").getBoundingClientRect(),
    r = o.clientX - n.left,
    e = o.clientY - n.top;
  ((qt.x1 = r), (qt.y1 = e));
  let f = qt.d.style;
  ((f.left = Math.min(qt.x, r) + "px"),
    (f.top = Math.min(qt.y, e) + "px"),
    (f.width = Math.abs(r - qt.x) + "px"),
    (f.height = Math.abs(e - qt.y) + "px"));
});
h("#pg").addEventListener("pointerup", () => {
  if (!qt) return;
  let o = qt;
  if (((qt = null), o.x1 === void 0)) {
    o.d.remove();
    return;
  }
  let n = (p, d) => [ne[0] + (p / o.w) * Me, ne[1] + (d / o.h) * Ze],
    r = n(Math.min(o.x, o.x1), Math.min(o.y, o.y1)),
    e = n(Math.max(o.x, o.x1), Math.max(o.y, o.y1)),
    f = (p) => p[0] < e[0] && p[2] > r[0] && p[1] < e[1] && p[3] > r[1];
  (Ce.forEach((p, d) => {
    f(Gn(p)) && Be.add("t" + d);
  }),
    Rt.forEach((p, d) => {
      f(p.r) && Be.add("i" + d);
    }),
    qe());
});
Object.assign(er, {
  select: "Tap items to select them, then move, align or delete",
});
document.querySelectorAll("[data-m]").forEach((o) =>
  o.addEventListener("click", () => {
    (pe !== "select" && (Be = new Set()), Id());
  }),
);
async function Ed(o, n) {
  try {
    // inside Claude or the Android app: their save; on an ordinary website: the browser's download
    let r = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
    if (!r && !(window.claude && window.claude.use)) r = { save: async ({ filename, data }) => { const u = URL.createObjectURL(new Blob([data])), a = document.createElement("a"); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); } };
    return r
      ? (await r.save({ filename: o, data: n }), q("Saved " + o), !0)
      : (q("Saving isn't available in this view"), !1);
  } catch (r) {
    return (
      q(
        r && r.code === "declined"
          ? "Save cancelled"
          : "Save failed: " + (r.message || r),
      ),
      !1
    );
  }
}
function Wu() {
  ((h("#sfn").value = Fo),
    (h("#sttl").value = j.getMetaData("info:Title") || ""),
    (h("#saut").value = j.getMetaData("info:Author") || ""),
    h("#ssub") && (h("#ssub").value = j.getMetaData("info:Subject") || ""),
    h("#skw") && (h("#skw").value = j.getMetaData("info:Keywords") || ""),
    (h("#spm").innerHTML =
      '<option value="none">No password</option>' +
      (Lo ? '<option value="keep">Keep the current password</option>' : "") +
      '<option value="new">Set a password</option>'),
    (h("#spm").value = Lo ? "keep" : "none"),
    (h("#spw").hidden = !0),
    (h("#spw").value = ""),
    (h("#svp").hidden = !1));
}
h("#spm").onchange = () => {
  h("#spw").hidden = h("#spm").value !== "new";
};
h("#svc").onclick = () => {
  h("#svp").hidden = !0;
};
h("#svg").onclick = async () => {
  try {
    let o = h("#sfn").value.trim() || "edited.pdf";
    /\.pdf$/i.test(o) || (o += ".pdf");
    let n = ge.openDocument(kt(), "application/pdf");
    (h("#sfl").checked && n.bake(!0, !0),
      n.setMetaData("info:Title", h("#sttl").value),
      n.setMetaData("info:Author", h("#saut").value),
      h("#ssub") && n.setMetaData("info:Subject", h("#ssub").value),
      h("#skw") && n.setMetaData("info:Keywords", h("#skw").value));
    let r = h("#sopt").checked
        ? "garbage=deduplicate,compress,clean"
        : "compress",
      e = h("#spm").value,
      f = e === "keep" ? vi : e === "new" ? h("#spw").value : "";
    if (e === "new" && !f) {
      q("Type a password first");
      return;
    }
    if (/[,=]/.test(f)) {
      q("Passwords can't contain commas or = signs");
      return;
    }
    f && (r += `,encrypt=aes-256,user-password=${f},owner-password=${f}`);
    // a large fallback font (Chinese/Japanese/Korean) was embedded: keep only the letters used
    if (window.__bigFont) { try { n.subsetFonts(); /garbage/.test(r) || (r = "garbage=deduplicate," + r); } catch {} }
    let p = n.saveToBuffer(r).asUint8Array();
    ((h("#svp").hidden = !0), (Fo = o), await Ed(o, p));
  } catch (o) {
    q("Save failed: " + (o.message || o));
  }
};
var He = new Set(),
  qr = null,
  nr = () => (He.size ? [...He].sort((o, n) => o - n) : [ue]);
function Zc() {
  h("#pgc").textContent =
    j.countPages() +
    " pages" +
    (He.size
      ? ` \xB7 ${He.size} selected`
      : " \xB7 tap to select, tap the number to open");
}
function $u(o) {
  let n = Cn.get(o);
  if (n) return n;
  let r = j.loadPage(o),
    e = r.getBounds(),
    f = 150 / (e[2] - e[0]);
  return (
    (n = URL.createObjectURL(
      new Blob([r.toPixmap(dt.scale(f, f), Q.DeviceRGB, !1, !0).asPNG()], {
        type: "image/png",
      }),
    )),
    Cn.set(o, n),
    n
  );
}
function ro() {
  let o = h("#pgt");
  o.innerHTML = "";
  let n = j.countPages();
  (Zc(),
    qr && qr.disconnect(),
    (qr = new IntersectionObserver(
      (r) => {
        for (let e of r)
          if (e.isIntersecting) {
            qr.unobserve(e.target);
            let f = e.target;
            setTimeout(() => {
              try {
                f.src = $u(+f.dataset.i);
              } catch {}
            }, 0);
          }
      },
      { root: o, rootMargin: "300px" },
    )));
  for (let r = 0; r < n; r++) {
    let e = document.createElement("div");
    e.className = "th" + (He.has(r) ? " sel" : "") + (r === ue ? " cur" : "");
    let f = document.createElement("img");
    f.dataset.i = r;
    let p = j.loadPage(r).getBounds();
    f.style.aspectRatio = p[2] - p[0] + "/" + (p[3] - p[1]);
    let d = document.createElement("span");
    ((d.className = "n"),
      (d.textContent = r + 1),
      e.append(f, d),
      (e.onclick = (l) => {
        if (l.target === d) {
          ((ue = r), (h("#pgs").hidden = !0), Ke());
          return;
        }
        (He.has(r) ? He.delete(r) : He.add(r), e.classList.toggle("sel"), Zc());
      }),
      o.append(e),
      qr.observe(f));
  }
}
h("#pages").onclick = () => {
  ((He = new Set()), (h("#pgs").hidden = !1), ro());
};
h("#pgx").onclick = () => {
  h("#pgs").hidden = !0;
};
function dn(o, n) {
  try {
    if (((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []), o() === !1)) {
      Le.pop();
      return;
    }
    (Cn.forEach((e) => URL.revokeObjectURL(e)),
      Cn.clear(),
      (He = new Set()),
      (ue = Math.max(0, Math.min(ue, j.countPages() - 1))),
      Ke(),
      ro(),
      q(n));
  } catch (r) {
    (Le.pop(), q("Page edit failed: " + r.message));
  }
}
h("#pg-all").onclick = () => {
  ((He =
    He.size === j.countPages()
      ? new Set()
      : new Set([...Array(j.countPages()).keys()])),
    ro());
};
h("#pg-rot").onclick = () =>
  dn(() => {
    for (let o of nr()) {
      let n = j.loadPage(o).getObject(),
        r = 0;
      try {
        r = n.getInheritable("Rotate").asNumber() || 0;
      } catch {}
      n.put("Rotate", (r + 90) % 360);
    }
  }, "Rotated");
h("#pg-del").onclick = () =>
  dn(() => {
    let o = nr();
    if (o.length >= j.countPages())
      return (q("A PDF needs at least one page"), !1);
    for (let n of o.slice().reverse()) j.deletePage(n);
  }, "Deleted");
function Pd(o) {
  let n = j.countPages(),
    r = new Set(nr()),
    e = [...Array(n).keys()];
  if (o < 0)
    for (let p = 1; p < n; p++)
      r.has(e[p]) && !r.has(e[p - 1]) && ([e[p], e[p - 1]] = [e[p - 1], e[p]]);
  else
    for (let p = n - 2; p >= 0; p--)
      r.has(e[p]) && !r.has(e[p + 1]) && ([e[p], e[p + 1]] = [e[p + 1], e[p]]);
  let f = ue;
  (dn(() => (j.rearrangePages(e), (ue = e.indexOf(f)), !0), "Moved"),
    (He = new Set(e.map((p, d) => (r.has(p) ? d : -1)).filter((p) => p >= 0))),
    ro());
}
h("#pg-l").onclick = () => Pd(-1);
h("#pg-r").onclick = () => Pd(1);
h("#pg-dup").onclick = () =>
  dn(() => {
    for (let o of nr().slice().reverse()) j.graftPage(o + 1, j, o);
  }, "Duplicated");
h("#pg-blank").onclick = () =>
  dn(() => {
    for (let o of nr().slice().reverse()) {
      let n = j.loadPage(o).getBounds();
      j.insertPage(o + 1, j.addPage(n, 0, j.newDictionary(), ""));
    }
  }, "Blank page added");
h("#pg-ins").onclick = () => h("#pgf").click();
h("#pgf").onchange = async (o) => {
  let all = [...o.target.files], n = all[0];
  if (all.length > 1) {
    o.target.value = "";
    try {
      const docs = [];
      for (const f of all) { const d = ge.openDocument(new Uint8Array(await f.arrayBuffer()), "application/pdf"); if (d.needsPassword()) { q(f.name + " is password protected; unlock it first"); return; } docs.push(d); }
      let at = Math.max(...nr()) + 1, tot = 0;
      dn(() => { for (const d of docs) { const c = d.countPages(); for (let p = 0; p < c; p++) j.graftPage(at++, d, p); tot += c; } }, `Inserted ${all.length} PDFs`);
    } catch (r) { q("Can't read that PDF: " + r.message); }
    return;
  }
  if (((o.target.value = ""), !!n))
    try {
      let r = ge.openDocument(
        new Uint8Array(await n.arrayBuffer()),
        "application/pdf",
      );
      if (r.needsPassword()) {
        q("That PDF is password protected; unlock it first");
        return;
      }
      let e = Math.max(...nr()) + 1,
        f = r.countPages();
      dn(() => {
        for (let p = 0; p < f; p++) j.graftPage(e + p, r, p);
      }, `Inserted ${f} page(s) from ${n.name}`);
    } catch (r) {
      q("Can't read that PDF: " + r.message);
    }
};
h("#pg-ext").onclick = async () => {
  let o = nr(),
    n = new ot();
  try {
    for (let e of o) n.graftPage(-1, j, e);
    let r = n.saveToBuffer("garbage=deduplicate,compress").asUint8Array();
    await Ed(
      Fo.replace(/\.pdf$/i, "") +
        "-pages-" +
        o.map((e) => e + 1).join("_") +
        ".pdf",
      r,
    );
  } catch (r) {
    q("Extract failed: " + r.message);
  }
};
var xe = "pen",
  wi = [],
  Qn = -1,
  xt = null,
  Di = [],
  gi = [];
function Sd(o) {
  let n = [],
    r = [],
    e = (p, d, l) => [p[0] * d + p[2] * l + p[4], p[1] * d + p[3] * l + p[5]],
    f = (p, d, l) => {
      let g = [],
        w = [],
        D,
        I,
        E = (N, L) => {
          let R = e(d, N, L);
          return (g.push(R[0]), w.push(R[1]), R);
        };
      p.walk({
        moveTo(N, L) {
          ((g = []), (w = []), ([D, I] = E(N, L)));
        },
        lineTo(N, L) {
          let R = E(N, L);
          (l &&
            Math.abs(R[1] - I) < 0.25 &&
            Math.abs(R[0] - D) >= 6 &&
            r.push({
              y: (R[1] + I) / 2,
              x0: Math.min(R[0], D),
              x1: Math.max(R[0], D),
              w: l,
            }),
            (D = R[0]),
            (I = R[1]));
        },
        curveTo(N, L, R, H, F, V) {
          let W = E(F, V);
          ((D = W[0]), (I = W[1]));
        },
        closePath() {
          if (g.length >= 4 && g.length <= 12) {
            let N = Math.min(...g),
              L = Math.max(...g),
              R = Math.min(...w),
              H = Math.max(...w),
              F = L - N,
              V = H - R;
            (!l &&
              V < 3 &&
              F >= 6 &&
              g.length <= 6 &&
              r.push({ y: (R + H) / 2, x0: N, x1: L, w: Math.max(V, 0.3) }),
              F >= 5 &&
                F <= 34 &&
                V >= 5 &&
                V <= 34 &&
                Math.abs(F - V) <= Math.max(F, V) * 0.2 &&
                !n.some(
                  (W) => Math.abs(W[0] - N) < 1 && Math.abs(W[1] - R) < 1,
                ) &&
                n.push([N, R, L, H]));
          }
        },
      });
    };
  return (
    o.run(
      new ie({
        strokePath(p, d, l) {
          let g = 0.5;
          try {
            g = d.getLineWidth() * Math.abs(l[0] || 1);
          } catch {}
          f(p, l, Math.max(g, 0.2));
        },
        fillPath(p, d, l) {
          f(p, l, 0);
        },
      }),
      dt.identity,
    ),
    { sq: n, hr: r }
  );
}
function Od(o, n) {
  for (let r of o) {
    r.ulr = null;
    let e = r.s,
      f = r.b[2] - r.b[0],
      p = null,
      d = 1e9;
    for (let l of n) {
      let g = l.y - r.oy;
      g < 0.02 * e ||
        g > 0.36 * e ||
        l.w > 3 ||
        l.x0 < r.b[0] - 3 ||
        l.x1 > r.b[2] + 4 ||
        l.x1 - l.x0 < 0.6 * f ||
        (g < d && ((d = g), (p = l)));
    }
    p && (r.ulr = p);
  }
}
var rr = (o) =>
  o
    .filter((n) => n.ulr)
    .map((n) => [
      n.ulr.x0 - 0.6,
      n.ulr.y - Math.max(n.ulr.w, 0.6),
      n.ulr.x1 + 0.6,
      n.ulr.y + Math.max(n.ulr.w, 0.6),
    ]);
function zu(o) {
  let n = null,
    r = 16;
  for (let e of Di) {
    let f = (e[0] + e[2]) / 2,
      p = (e[1] + e[3]) / 2,
      d = Math.hypot(o[0] - f, o[1] - p);
    d < r && ((r = d), (n = e));
  }
  return n;
}
var No = (o) => [1, 3, 5].map((n) => parseInt(o.substr(n, 2), 16) / 255),
  ed = {
    hl: "#ffe600",
    ul: "#e0245e",
    st: "#e0245e",
    pen: "#e0245e",
    rect: "#e0245e",
    ell: "#e0245e",
    line: "#e0245e",
    arrow: "#e0245e",
    note: "#ffcc00",
    chk: "#1a7f3c",
    crs: "#c0182f",
    date: "#111111",
    txt: "#111111",
  };
function Ai(o) {
  if (
    ((xe = o),
    document
      .querySelectorAll("#dp [data-t]")
      .forEach((r) => r.classList.toggle("on", r.dataset.t === o)),
    ed[o] && (h("#dcol").value = ed[o]),
    (h("#dtxt").hidden = o !== "txt"),
    (h("#dsel").hidden = o !== "sel" || Qn < 0),
    (Qn = -1),
    o === "sign")
  ) {
    Yu();
    return;
  }
  (qe(),
    q(
      {
        pan: "Pan: drag to scroll the page",
        sel: "Tap a mark to select it, then Delete",
        pen: "Draw with your finger or mouse",
        hl: "Drag over text to highlight it",
        ul: "Drag over text to underline it",
        st: "Drag over text to strike it out",
        rect: "Drag to draw a rectangle",
        ell: "Drag to draw an ellipse",
        line: "Drag to draw a line",
        arrow: "Drag to draw an arrow",
        note: "Tap where the note goes",
        chk: "Tap a box to place a tick",
        crs: "Tap a box to place a cross",
        date: "Tap to place today's date",
        txt: "Type the stamp text, then tap to place it",
      }[o] || "",
    ));
}
document
  .querySelectorAll("#dp [data-t]")
  .forEach((o) => (o.onclick = () => Ai(o.dataset.t)));
Object.assign(er, { draw: "Choose a tool, then draw on the page" });
document.querySelectorAll("[data-m]").forEach((o) =>
  o.addEventListener("click", () => {
    ((h("#dp").hidden = pe !== "draw"),
      pe === "draw" && Ai(xe === "sign" ? "pen" : xe));
  }),
);
function cn(o, n) {
  try {
    ((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []), o(j.loadPage(ue)), Ke(), q(n));
  } catch (r) {
    (Le.pop(), Ke(), q("Failed: " + r.message));
  }
}
var yr = (o, n, r) => {
    let e = o.createAnnotation(n);
    (r(e), e.update());
  },
  kd = () => parseFloat(h("#dw").value) || 2;
function Vu(o) {
  let n = Ce.filter((e) => {
      let f = Gn(e);
      return f[0] < o[2] && f[2] > o[0] && f[1] < o[3] && f[3] > o[1];
    }),
    r = n.length === 1;
  return n.map((e) => {
    let f = Gn(e),
      p = r ? Math.max(f[0], o[0]) : f[0],
      d = r ? Math.min(f[2], o[2]) : f[2];
    return [p, f[1], d, f[1], p, f[3], d, f[3]];
  });
}
var Ju = () =>
  new Date().toLocaleDateString(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
function Rd(o) {
  let n = h("#pg").getBoundingClientRect();
  return [
    ne[0] + ((o.clientX - n.left) / n.width) * Me,
    ne[1] + ((o.clientY - n.top) / n.height) * Ze,
  ];
}
function qu() {
  if (!xt) return;
  let o = xt.svg;
  o ||
    ((o = xt.svg =
      document.createElementNS("http://www.w3.org/2000/svg", "svg")),
    o.setAttribute("viewBox", `${ne[0]} ${ne[1]} ${Me} ${Ze}`),
    o.setAttribute("preserveAspectRatio", "none"),
    (o.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none"),
    h("#boxes").appendChild(o));
  let n = h("#dcol").value,
    r = kd(),
    e = xt.p,
    f = e[0],
    p = e[e.length - 1],
    d = xe,
    l = "";
  (d === "pen"
    ? (l = `<polyline points="${e.map((g) => g.join(",")).join(" ")}" fill="none" stroke="${n}" stroke-width="${r}" stroke-linecap="round" stroke-linejoin="round"/>`)
    : d === "rect"
      ? (l = `<rect x="${Math.min(f[0], p[0])}" y="${Math.min(f[1], p[1])}" width="${Math.abs(p[0] - f[0])}" height="${Math.abs(p[1] - f[1])}" fill="${h("#dfill").checked ? n : "none"}" fill-opacity=".3" stroke="${n}" stroke-width="${r}"/>`)
      : d === "ell"
        ? (l = `<ellipse cx="${(f[0] + p[0]) / 2}" cy="${(f[1] + p[1]) / 2}" rx="${Math.abs(p[0] - f[0]) / 2}" ry="${Math.abs(p[1] - f[1]) / 2}" fill="${h("#dfill").checked ? n : "none"}" fill-opacity=".3" stroke="${n}" stroke-width="${r}"/>`)
        : d === "line" || d === "arrow"
          ? (l = `<line x1="${f[0]}" y1="${f[1]}" x2="${p[0]}" y2="${p[1]}" stroke="${n}" stroke-width="${r}" stroke-linecap="round"/>`)
          : (l = `<rect x="${Math.min(f[0], p[0])}" y="${Math.min(f[1], p[1])}" width="${Math.abs(p[0] - f[0])}" height="${Math.abs(p[1] - f[1])}" fill="${n}" fill-opacity=".25" stroke="${n}" stroke-dasharray="3"/>`),
    (o.innerHTML = l));
}
var Xu = new Set(["pen", "hl", "ul", "st", "rect", "ell", "line", "arrow"]);
h("#pg").addEventListener("pointerdown", (o) => {
  if (pe !== "draw" || !j || xe === "pan" || xe === "sel" || xe === "sign")
    return;
  let n = Rd(o);
  if (Xu.has(xe)) {
    ((xt = { p: [n] }), h("#pg").setPointerCapture(o.pointerId));
    return;
  }
  let r = No(h("#dcol").value),
    e = parseFloat(h("#dsz").value) || 14;
  if (xe === "note") {
    if (window.__noteAt && window.__noteAt(o, n)) return;
    if (window.__notePrompt) return void window.__notePrompt(o.clientX, o.clientY, "", (f) => { f && cn(
      (p) =>
        yr(p, "Text", (d) => {
          (d.setRect([n[0], n[1], n[0] + 22, n[1] + 22]),
            d.setContents(f),
            d.setColor(r));
        }),
      "Comment added. Save when done.",
    ); });
    let f = prompt("Note text");
    if (!f) return;
    cn(
      (p) =>
        yr(p, "Text", (d) => {
          (d.setRect([n[0], n[1], n[0] + 22, n[1] + 22]),
            d.setContents(f),
            d.setColor(r));
        }),
      "Comment added. Save when done.",
    );
  } else if (xe === "chk" || xe === "crs") {
    let f = e,
      p = n[0],
      d = n[1],
      l = zu(n);
    l &&
      ((f = Math.max(l[2] - l[0], l[3] - l[1]) * 0.9),
      (p = (l[0] + l[2]) / 2),
      (d = (l[1] + l[3]) / 2));
    let g =
      xe === "chk"
        ? [
            [
              [p - 0.45 * f, d + 0.05 * f],
              [p - 0.15 * f, d + 0.4 * f],
              [p + 0.5 * f, d - 0.4 * f],
            ],
          ]
        : [
            [
              [p - 0.4 * f, d - 0.4 * f],
              [p + 0.4 * f, d + 0.4 * f],
            ],
            [
              [p + 0.4 * f, d - 0.4 * f],
              [p - 0.4 * f, d + 0.4 * f],
            ],
          ];
    cn(
      (w) =>
        yr(w, "Ink", (D) => {
          (D.setInkList(g),
            D.setBorderWidth(Math.max(1, f * 0.14)),
            D.setColor(r));
        }),
      (xe === "chk" ? "Tick" : "Cross") + " added. Save when done.",
    );
  } else if (xe === "date" || xe === "txt") {
    let f = xe === "date" ? Ju() : h("#dtxt").value;
    if (!f) {
      q("Type the stamp text first");
      return;
    }
    // a text box mark (not page text), so Select / move can move or delete it
    const bold = xe === "txt", w = f.length * e * (bold ? 0.6 : 0.55) + e * 0.8;
    cn(
      (p) =>
        yr(p, "FreeText", (d) => {
          (d.setRect([n[0] - 2, n[1] - e * 0.95, n[0] + w, n[1] + e * 0.4]),
            d.setContents(f),
            d.setDefaultAppearance(bold ? "HeBo" : "Helv", e, r),
            d.setBorderWidth(0));
        }),
      "Stamp added. Use Select / move to move it. Save when done.",
    );
  }
});
h("#pg").addEventListener("pointermove", (o) => {
  if (!xt) return;
  let n = Rd(o);
  if (xe === "pen") {
    let r = xt.p[xt.p.length - 1];
    Math.hypot(n[0] - r[0], n[1] - r[1]) > 0.6 && xt.p.push(n);
  } else xt.p = [xt.p[0], n];
  qu();
});
h("#pg").addEventListener("pointerup", (o) => {
  if (!xt) return;
  let n = xt;
  ((xt = null), n.svg && n.svg.remove());
  let r = n.p,
    e = r[0],
    f = r[r.length - 1],
    p = No(h("#dcol").value),
    d = kd();
  if (
    r.length < 2 ||
    (Math.hypot(f[0] - e[0], f[1] - e[1]) < 2 && xe !== "pen")
  )
    return;
  let l = [
    Math.min(e[0], f[0]),
    Math.min(e[1], f[1]),
    Math.max(e[0], f[0]),
    Math.max(e[1], f[1]),
  ];
  if (xe === "pen")
    cn(
      (g) =>
        yr(g, "Ink", (w) => {
          (w.setInkList([r]), w.setBorderWidth(d), w.setColor(p));
        }),
      "Drawing added. Save when done.",
    );
  else if (xe === "rect" || xe === "ell")
    cn(
      (g) =>
        yr(g, xe === "rect" ? "Square" : "Circle", (w) => {
          (w.setRect(l),
            w.setBorderWidth(d),
            w.setColor(p),
            h("#dfill").checked && w.setInteriorColor(p));
        }),
      "Shape added. Save when done.",
    );
  else if (xe === "line" || xe === "arrow")
    cn(
      (g) =>
        yr(g, "Line", (w) => {
          (w.setLine(e, f),
            w.setBorderWidth(d),
            w.setColor(p),
            xe === "arrow" && w.setLineEndingStyles("None", "OpenArrow"));
        }),
      "Line added. Save when done.",
    );
  else {
    let g = Vu(l);
    if (!g.length) {
      q("No text there");
      return;
    }
    cn(
      (w) =>
        yr(
          w,
          { hl: "Highlight", ul: "Underline", st: "StrikeOut" }[xe],
          (D) => {
            (D.setQuadPoints(g), D.setColor(p));
          },
        ),
      "Marked. Save when done.",
    );
  }
});
h("#ddel").onclick = () => {
  if (Qn < 0) return;
  let o = Qn;
  ((Qn = -1),
    (h("#dsel").hidden = !0),
    cn((n) => {
      let r = n
        .getAnnotations()
        .filter(
          (e) => !["Link", "Popup", "Widget", "Redact"].includes(e.getType()),
        );
      n.deleteAnnotation(r[o]);
    }, "Mark deleted."));
};
var Yn = null,
  Dr = [],
  Li = "pdfed_sig",
  oo = () => h("#sgc"),
  Mi = () => oo().getContext("2d");
function Ad() {
  let o = oo();
  ((o.width = 640), (o.height = 260));
  let n = Mi();
  (n.clearRect(0, 0, 640, 260),
    (n.lineWidth = 5),
    (n.lineCap = "round"),
    (n.lineJoin = "round"),
    (n.strokeStyle = "#0b1f6b"),
    (Dr = []));
}
function Yu() {
  Ad();
  let o = !1;
  try {
    o = !!localStorage.getItem(Li);
  } catch {}
  ((h("#sguse").hidden = !o), (h("#sg").hidden = !1));
}
var Ld = (o) => {
  let n = oo().getBoundingClientRect();
  return [
    ((o.clientX - n.left) / n.width) * 640,
    ((o.clientY - n.top) / n.height) * 260,
  ];
};
h("#sgc").onpointerdown = (o) => {
  ((Yn = Ld(o)), oo().setPointerCapture(o.pointerId), Dr.push(Yn));
  let n = Mi();
  (n.beginPath(), n.moveTo(...Yn), n.lineTo(Yn[0] + 0.1, Yn[1]));
};
h("#sgc").onpointermove = (o) => {
  if (!Yn) return;
  let n = Ld(o),
    r = Mi();
  (r.lineTo(...n), r.stroke(), r.beginPath(), r.moveTo(...n), Dr.push(n));
};
h("#sgc").onpointerup = () => {
  Yn = null;
};
h("#sgclr").onclick = Ad;
h("#sgx").onclick = () => {
  ((h("#sg").hidden = !0), Ai("pen"));
};
async function Md(o) {
  let n = new Uint8Array(await o.arrayBuffer());
  h("#sg").hidden = !0;
  let r;
  try {
    r = new it(n);
  } catch {
    q("Can't read the signature");
    return;
  }
  let e = r.getWidth(),
    f = r.getHeight(),
    p = Math.min(170, Me * 0.35),
    d = (p * f) / e,
    l = ne[0] + (Me - p) / 2,
    g = ne[1] + (Ze - d) / 2;
  (Ho(
    (w) => Wo(w, Uo(w, j.addImage(r)), [p, 0, 0, d, l, g]),
    "Signature placed. Move or resize it, then Apply.",
  ),
    document.querySelector("[data-m=img]").click(),
    Rt.length && Dd(Rt.length - 1));
}
h("#sgok").onclick = () => {
  if (Dr.length < 3) {
    q("Draw your signature first");
    return;
  }
  let o = Dr.map((g) => g[0]),
    n = Dr.map((g) => g[1]),
    r = 10,
    e = Math.max(0, Math.min(...o) - r),
    f = Math.max(0, Math.min(...n) - r),
    p = Math.min(640, Math.max(...o) + r),
    d = Math.min(260, Math.max(...n) + r),
    l = document.createElement("canvas");
  if (
    ((l.width = p - e),
    (l.height = d - f),
    l.getContext("2d").drawImage(oo(), e, f, p - e, d - f, 0, 0, p - e, d - f),
    h("#sgrem").checked)
  )
    try {
      localStorage.setItem(Li, l.toDataURL("image/png"));
    } catch {}
  l.toBlob((g) => Md(g), "image/png");
};
h("#sguse").onclick = async () => {
  try {
    let o = await fetch(localStorage.getItem(Li));
    Md(await o.blob());
  } catch {
    q("No saved signature");
  }
};
var Ir = [],
  Bn = "fill",
  xi = -1,
  Xt = null;
function ji(o) {
  (o !== "addradio" && (RG = null), (Bn = o),
    document
      .querySelectorAll("#fp [data-f]")
      .forEach((n) => n.classList.toggle("on", n.dataset.f === o)),
    qe(),
    q(
      {
        fill: Ir.length
          ? "Tap a field to fill it in"
          : "No fillable fields on this page. Use + Text field, + Checkbox or + Dropdown to add some",
        addtext: "Drag a box where the text field should go",
        addcheck: "Drag a small box for the checkbox",
        addcombo: "Drag a box for the dropdown",
        addradio: "Drag a small box for each option of the group, one after another",
        addlist: "Drag a box for the list",
        props: "Tap a field to change its name and options",
        del: "Tap a field to delete it",
      }[o],
    ));
}
document
  .querySelectorAll("#fp [data-f]")
  .forEach((o) => (o.onclick = () => ji(o.dataset.f)));
Object.assign(er, { forms: "Tap a field to fill it in" });
document.querySelectorAll("[data-m]").forEach((o) =>
  o.addEventListener("click", () => {
    ((h("#fp").hidden = pe !== "forms"),
      (h("#fm").hidden = !0),
      pe === "forms" && ji(Bn));
  }),
);
function Ku(o) {
  let n = Ir[o];
  if (Bn === "del") {
    cn((e) => {
      e.deleteAnnotation(e.getWidgets()[o]);
    }, "Field deleted. Save when done.");
    return;
  }
  if (n.ro) {
    q("This field is read-only");
    return;
  }
  if (n.t === "checkbox" || n.t === "radiobutton") {
    cn((e) => {
      let f = e.getWidgets()[o];
      (f.toggle(), f.update());
    }, "Updated. Save when done.");
    return;
  }
  if (n.t === "signature") {
    q("Signature field: use Mark up, then Signature");
    return;
  }
  if (n.t !== "text" && n.t !== "combobox" && n.t !== "listbox") {
    q("This kind of field isn't supported");
    return;
  }
  ((xi = o), (h("#fmt").textContent = n.n || "Field"));
  let r = !!n.o;
  if (
    ((h("#fmv").hidden = r || n.ml),
    (h("#fmm").hidden = r || !n.ml),
    (h("#fms").hidden = !r),
    r)
  )
    ((h("#fms").innerHTML = n.o
      .map((e) => `<option>${e.replace(/[<&]/g, "")}</option>`)
      .join("")),
      (h("#fms").value = n.v));
  else {
    let e = n.ml ? h("#fmm") : h("#fmv");
    ((e.value = n.v),
      (e.maxLength = n.mx > 0 ? n.mx : 524288),
      setTimeout(() => e.focus(), 0));
  }
  h("#fm").hidden = !1;
}
h("#fmc").onclick = () => {
  h("#fm").hidden = !0;
};
h("#fma").onclick = () => {
  let o = Ir[xi],
    n = xi,
    r = !!o.o,
    e = r ? h("#fms").value : (o.ml ? h("#fmm") : h("#fmv")).value;
  ((h("#fm").hidden = !0),
    cn((f) => {
      let p = f.getWidgets()[n];
      (r ? p.setChoiceValue(e) : p.setTextValue(e), p.update());
    }, "Field filled. Save when done."));
};
function Qu(o, n, r) {
  let e = j.loadPage(ue),
    f = e.getObject(),
    p = j.getTrailer().get("Root"),
    d = p.get("AcroForm");
  (!d || d.isNull()) && ((d = j.newDictionary()), p.put("AcroForm", d));
  let l = d.get("Fields");
  (!l || l.isNull()) && ((l = j.newArray()), d.put("Fields", l));
  let g = d.get("DR");
  (!g || g.isNull()) && ((g = j.newDictionary()), d.put("DR", g));
  let w = g.get("Font");
  (!w || w.isNull()) && ((w = j.newDictionary()), g.put("Font", w));
  let D = w.get("Helv");
  (!D || D.isNull()) &&
    w.put("Helv", j.addSimpleFont(new ve("Helvetica"), "Latin"));
  let I = d.get("DA");
  (!I || I.isNull()) && d.put("DA", j.newString("/Helv 0 Tf 0 g"));
  let E = dt.invert(e.getTransform()),
    N = (v, $) => [E[0] * v + E[2] * $ + E[4], E[1] * v + E[3] * $ + E[5]],
    L = N(n[0], n[1]),
    R = N(n[2], n[3]),
    H = [
      Math.min(L[0], R[0]),
      Math.min(L[1], R[1]),
      Math.max(L[0], R[0]),
      Math.max(L[1], R[1]),
    ],
    F = j.newDictionary(),
    V = (v) => j.newName(v),
    W = (v) => j.newString(v),
    O = (v) => {
      let $ = j.newArray();
      return (v.forEach((le) => $.push(le)), $);
    };
  (F.put("Type", V("Annot")),
    F.put("Subtype", V("Widget")),
    F.put("T", W(r.name)),
    F.put("F", 4),
    F.put("Rect", O(H)));
  let A = j.newDictionary();
  (A.put("BC", O([0, 0, 0])),
    o === "text" &&
      (F.put("FT", V("Tx")),
      F.put(
        "DA",
        W(
          `/Helv ${Math.max(8, Math.min(14, Math.round((H[3] - H[1]) * 0.6)))} Tf 0 g`,
        ),
      ),
      F.put("V", W(""))),
    o === "check" &&
      (F.put("FT", V("Btn")),
      F.put("V", V("Off")),
      F.put("AS", V("Off")),
      F.put("DA", W("/ZaDb 0 Tf 0 g")),
      A.put("CA", W("4"))),
    o === "list" &&
      (F.put("FT", V("Ch")),
      F.put("DA", W("/Helv 11 Tf 0 g")),
      F.put("Opt", O(r.options.map(W))),
      F.put("V", W(r.options[0]))),
    o === "combo" &&
      (F.put("FT", V("Ch")),
      F.put("Ff", 1 << 17),
      F.put("DA", W("/Helv 11 Tf 0 g")),
      F.put("Opt", O(r.options.map(W))),
      F.put("V", W(r.options[0]))),
    F.put("MK", A));
  let C = j.addObject(F);
  l.push(C);
  let ae = f.get("Annots");
  ((!ae || ae.isNull()) && ((ae = j.newArray()), f.put("Annots", ae)),
    ae.push(C));
}
function Zu(o) {
  let n = new Set();
  try {
    for (let e = 0; e < j.countPages(); e++)
      j.loadPage(e)
        .getWidgets()
        .forEach((f) => n.add(f.getName()));
  } catch {}
  let r = 1;
  for (; n.has(o + r);) r++;
  return o + r;
}
h("#pg").addEventListener("pointerdown", (o) => {
  if (pe !== "forms" || !Bn.startsWith("add") || !j) return;
  let n = h("#pg").getBoundingClientRect(),
    r = document.createElement("div");
  ((r.className = "rd"),
    h("#boxes").appendChild(r),
    (Xt = {
      x: o.clientX - n.left,
      y: o.clientY - n.top,
      d: r,
      w: n.width,
      h: n.height,
    }),
    h("#pg").setPointerCapture(o.pointerId));
});
h("#pg").addEventListener("pointermove", (o) => {
  if (!Xt) return;
  let n = h("#pg").getBoundingClientRect(),
    r = o.clientX - n.left,
    e = o.clientY - n.top;
  ((Xt.x1 = r), (Xt.y1 = e));
  let f = Xt.d.style;
  ((f.left = Math.min(Xt.x, r) + "px"),
    (f.top = Math.min(Xt.y, e) + "px"),
    (f.width = Math.abs(r - Xt.x) + "px"),
    (f.height = Math.abs(e - Xt.y) + "px"));
});
h("#pg").addEventListener("pointerup", () => {
  if (!Xt) return;
  let o = Xt;
  if (
    ((Xt = null),
    o.d.remove(),
    o.x1 === void 0 || Math.abs(o.x1 - o.x) < 6 || Math.abs(o.y1 - o.y) < 6)
  )
    return;
  let n = (l, g) => [ne[0] + (l / o.w) * Me, ne[1] + (g / o.h) * Ze],
    r = n(Math.min(o.x, o.x1), Math.min(o.y, o.y1)),
    e = n(Math.max(o.x, o.x1), Math.max(o.y, o.y1)),
    f = Bn.slice(3),
    p = { name: f === "radio" ? (RG && RG.pg === ue ? RG.name : Zu("choice")) : Zu({ text: "text", check: "check", combo: "dropdown", list: "list" }[f]) };
  if (f === "combo" || f === "list") {
    let l = prompt(f === "list" ? "List options, separated by commas" : "Dropdown options, separated by commas", "Yes,No");
    if (
      !l ||
      ((p.options = l
        .split(",")
        .map((g) => g.trim())
        .filter(Boolean)),
      !p.options.length)
    )
      return;
  }
  let d = [r[0], r[1], e[0], e[1]];
  if (f === "check" || f === "radio") {
    let l = Math.max(e[0] - r[0], e[1] - r[1]);
    d = [r[0], r[1], r[0] + l, r[1] + l];
  }
  try {
    ((window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []), f === "radio" ? addRadio(d, p.name) : Qu(f, d, p));
    let l = kt();
    if (f === "radio") {
      (Bo(l, !0), ji("addradio"), q(`Option ${RG.n} added to "${p.name}". Drag another box for the next option, or tap Fill in when done.`));
      return;
    }
    (Bo(l, !0),
      ji("fill"),
      q(`Added field "${p.name}". Tap it to fill it in.`));
  } catch (l) {
    (Le.pop(), q("Couldn't add the field: " + l.message));
  }
});
var Ti = "wm",
  jd = () =>
    h("#xsel").value === "sel" && He.size
      ? [...He].sort((o, n) => o - n)
      : [...Array(j.countPages()).keys()];
function Ni(o) {
  ((Ti = o),
    (h("#xt").textContent = {
      wm: "Watermark",
      pn: "Page numbers, header and footer",
      cr: "Crop pages",
    }[o]));
  for (let n of ["wm", "pn", "cr"]) h("#x-" + n).hidden = n !== o;
  ((h("#xsel").innerHTML =
    '<option value="all">All pages</option>' +
    (He.size
      ? `<option value="sel" selected>Selected pages (${He.size})</option>`
      : "")),
    (h("#xp").hidden = !1));
}
h("#pg-wm").onclick = () => Ni("wm");
h("#pg-pn").onclick = () => Ni("pn");
h("#pg-cr").onclick = () => Ni("cr");
h("#xc").onclick = () => {
  h("#xp").hidden = !0;
};
h("#xo").onclick = () => {
  let o = jd();
  if (((h("#xp").hidden = !0), Ti === "wm")) {
    let n = h("#wmt").value.trim(),
      r = Math.max(0.03, Math.min(1, (+h("#wma").value || 20) / 100)),
      e = +h("#wmr").value,
      f = No(h("#wmc").value);
    if (!n) {
      q("Type the watermark text first");
      return;
    }
    dn(() => {
      for (let p of o) {
        let d = j.loadPage(p),
          l = d.getBounds(),
          g = l[2] - l[0],
          w = l[3] - l[1],
          D = e === 0 ? 0.8 * g : 0.62 * Math.hypot(g, w),
          I = Math.max(12, Math.min(260, D / Yr(n, "Helv", !0, !1, 1))),
          E = Yr(n, "Helv", !0, !1, I),
          N = (e * Math.PI) / 180,
          L = (l[0] + l[2]) / 2,
          R = (l[1] + l[3]) / 2;
        br(zt, j, d, {
          ox: L - (E / 2) * Math.cos(N) - 0.35 * I * Math.sin(N),
          oy: R + (E / 2) * Math.sin(N) + 0.35 * I * Math.cos(N),
          txt: n,
          size: I,
          col: f,
          fam: "Helv",
          bold: !0,
          it: !1,
          rot: e,
          alpha: r,
        });
      }
    }, `Watermark added to ${o.length} page(s)`);
  } else if (Ti === "pn") {
    let n = h("#pnf").value || "{n}",
      r = h("#pnp").value,
      e = +h("#pns").value || 10,
      f = +h("#pnm").value || 24,
      p = No(h("#pnc").value),
      d = +h("#pnst").value || 1,
      l = h("#pnsk").checked,
      g = j.countPages();
    dn(() => {
      o.forEach((w, D) => {
        if (l && D === 0) return;
        let I = j.loadPage(w),
          E = I.getBounds(),
          N = n.replace(/\{n\}/g, d + D - (l ? 1 : 0)).replace(/\{N\}/g, g),
          L = Yr(N, "Helv", !1, !1, e),
          R = r.endsWith("l")
            ? E[0] + f
            : r.endsWith("r")
              ? E[2] - f - L
              : (E[0] + E[2]) / 2 - L / 2,
          H = r.startsWith("t") ? E[1] + f + e * 0.75 : E[3] - f;
        br(zt, j, I, {
          ox: R,
          oy: H,
          txt: N,
          size: e,
          col: p,
          fam: "Helv",
          bold: !1,
          it: !1,
        });
      });
    }, `Added to ${o.length} page(s)`);
  } else {
    let n = ["t", "b", "l", "r"].map((r) => +h("#cr" + r).value || 0);
    dn(() => {
      for (let r of o) {
        let e = j.loadPage(r),
          f = e.getObject(),
          p = e.getBounds(),
          d = dt.invert(e.getTransform()),
          l = (E, N) => [
            d[0] * E + d[2] * N + d[4],
            d[1] * E + d[3] * N + d[5],
          ],
          g = l(p[0] + n[2], p[1] + n[0]),
          w = l(p[2] - n[3], p[3] - n[1]),
          D = [
            Math.min(g[0], w[0]),
            Math.min(g[1], w[1]),
            Math.max(g[0], w[0]),
            Math.max(g[1], w[1]),
          ];
        if (D[2] - D[0] < 20 || D[3] - D[1] < 20)
          throw new Error("Crop is too large");
        let I = j.newArray();
        (D.forEach((E) => I.push(E)), f.put("CropBox", I));
      }
    }, `Cropped ${o.length} page(s)`);
  }
};
h("#crreset").onclick = () => {
  let o = jd();
  ((h("#xp").hidden = !0),
    dn(() => {
      for (let n of o) {
        let r = j.loadPage(n).getObject();
        if ((r.delete?.("CropBox"), !r.delete)) {
          let e = r.getInheritable("MediaBox");
          r.put("CropBox", e);
        }
      }
    }, "Crop reset"));
};
function Nd(o) {
  let r = o.toPixmap(dt.scale(2, 2), Q.DeviceRGB, !1, !1);
  return {
    d: r.getPixels(),
    w: r.getWidth(),
    h: r.getHeight(),
    st: r.getStride(),
    b: o.getBounds(),
    S: 2,
  };
}
function Fd(o, n) {
  let { d: r, w: e, h: f, st: p, b: d, S: l } = o,
    g = Math.max(0, Math.floor((n[0] - d[0]) * l)),
    w = Math.min(e - 1, Math.ceil((n[2] - d[0]) * l)),
    D = Math.max(0, Math.floor((n[1] - d[1]) * l)),
    I = Math.min(f - 1, Math.ceil((n[3] - d[1]) * l)),
    E = (O, A) => {
      let C = A * p + O * 3;
      return [r[C], r[C + 1], r[C + 2]];
    },
    N = [],
    L = 3;
  for (let O = g; O <= w; O += 2)
    for (let A of [Math.max(0, D - L), Math.min(f - 1, I + L)]) N.push(E(O, A));
  for (let O = D; O <= I; O += 2)
    for (let A of [Math.max(0, g - L), Math.min(e - 1, w + L)]) N.push(E(A, O));
  let R = (O) => {
      let A = N.map((C) => C[O]).sort((C, ae) => C - ae);
      return A.length ? A[A.length >> 1] : 255;
    },
    H = [R(0), R(1), R(2)],
    F = [];
  for (let O = D; O <= I; O++)
    for (let A = g; A <= w; A++) {
      let C = E(A, O);
      F.push([
        Math.abs(C[0] - H[0]) + Math.abs(C[1] - H[1]) + Math.abs(C[2] - H[2]),
        C,
      ]);
    }
  F.sort((O, A) => A[0] - O[0]);
  let V = F.slice(0, Math.max(1, Math.floor(F.length * 0.06))),
    W = [0, 1, 2].map((O) => V.reduce((A, C) => A + C[1][O], 0) / V.length);
  return { bg: H.map((O) => O / 255), ink: W.map((O) => O / 255) };
}
function Fi(o, n) {
  if (!n.length) return [];
  let r = Nd(o);
  return n.map((e) => ({
    x0: e[0] - 1,
    y0: e[1] - 1,
    x1: e[2] + 1,
    y1: e[3] + 1,
    c: Fd(r, e).bg,
  }));
}
var el =
    'let core,api;self.onmessage=async e=>{const m=e.data;try{if(m.type==="init"){core=await TesseractCore({wasmBinary:new Uint8Array(m.wasm)});for(const L of m.langs)core.FS.writeFile("./"+L.n+".traineddata",new Uint8Array(L.data));api=new core.TessBaseAPI();if(api.Init(null,m.lang,1,undefined)!==0)throw new Error("engine init failed");postMessage({type:"ready"})}else if(m.type==="ocr"){core.FS.writeFile("/input",new Uint8Array(m.png));if(api.SetImageFile(1,0)===1)throw new Error("bad image");api.Recognize(null);postMessage({type:"result",tsv:api.GetTSVText(0)})}}catch(err){postMessage({type:"error",msg:String(err&&err.message||err)})}};',
  td = (o) => {
    let n = atob(h("#" + o).textContent.trim()),
      r = new Uint8Array(n.length);
    for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
    return r;
  },
  nd = async (o) =>
    new Uint8Array(
      await new Response(
        new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),
      ).arrayBuffer(),
    ),
  Xr = null,
  Ii = !1;
// language data: English is built in; the others are separate files next to the page (lang/xxx.traineddata.wasm: gzipped Tesseract data, named .wasm so the host serves it as binary)
var LDC = new Map();
async function langData(code) {
  if (LDC.has(code)) return LDC.get(code);
  let b;
  if (code === "eng") b = await nd(td("ocrd"));
  else {
    const r = await fetch("lang/" + code + ".traineddata.wasm");
    if (!r.ok) throw new Error("the " + code + " language file isn't available (" + r.status + ")");
    b = new Uint8Array(await r.arrayBuffer());
    b[0] === 0x1f && b[1] === 0x8b && (b = await nd(b));
  }
  LDC.set(code, b);
  return b;
}
async function tl(o) {
  const lang = window.__ocrLang || "eng";
  if (Xr && Xr.lang === lang) return Xr;
  if (Xr) { try { Xr.kill && Xr.kill(); } catch {} Xr = null; }
  (o("Preparing the reading engine\u2026"),
    await new Promise((e) => setTimeout(e, 40)));
  const langs = [];
  for (const c of lang.split("+")) { o("Loading the " + c + " language data\u2026"); langs.push({ n: c, data: await langData(c) }); }
  let n = await nd(td("ocrw"));
  try {
    if (window.__noWorker) throw new Error("no worker");
    let e = new Worker(
      URL.createObjectURL(
        new Blob(
          [
            zc +
              `
` +
              el,
          ],
          { type: "text/javascript" },
        ),
      ),
    );
    (await new Promise((f, p) => {
      ((e.onmessage = (d) => {
        d.data.type === "ready"
          ? f()
          : d.data.type === "error" && p(new Error(d.data.msg));
      }),
        (e.onerror = (d) => p(new Error(d.message || "worker error"))),
        e.postMessage({
          type: "init",
          wasm: n.buffer.slice(0),
          lang,
          langs: langs.map((L) => ({ n: L.n, data: L.data.buffer.slice(0) })),
        }));
    }),
      (Xr = {
        lang,
        kill: () => e.terminate(),
        mode: "worker",
        run: (f) =>
          new Promise((p, d) => {
            ((e.onmessage = (l) => {
              l.data.type === "result"
                ? p(l.data.tsv)
                : l.data.type === "error" && d(new Error(l.data.msg));
            }),
              e.postMessage({ type: "ocr", png: f.buffer.slice(0) }));
          }),
      }));
  } catch {
    let f = await (0, rd.default)({ wasmBinary: n });
    for (const L of langs) f.FS.writeFile("./" + L.n + ".traineddata", L.data);
    let p = new f.TessBaseAPI();
    if (p.Init(null, lang, 1, void 0) !== 0)
      throw new Error("The reading engine could not start");
    Xr = {
      lang,
      mode: "main",
      run: async (d) => (
        await new Promise((l) => setTimeout(l, 40)),
        f.FS.writeFile("/input", d),
        p.SetImageFile(1, 0),
        p.Recognize(null),
        p.GetTSVText(0)
      ),
    };
  }
  return Xr;
}
h("#pg-ocr").onclick = () => {
  ((h("#ocsel").innerHTML =
    `<option value="cur">This page (${ue + 1})</option>` +
    '<option value="all" selected>All pages</option>' +
    (He.size
      ? `<option value="sel" selected>Selected pages (${He.size})</option>`
      : "")),
    (h("#ocs").textContent =
      "About 5 to 10 seconds per page."),
    (h("#oco").disabled = !1),
    (h("#ocp").hidden = !1));
};
h("#occ").onclick = () => {
  ((Ii = !0), (h("#ocp").hidden = !0));
};
h("#oco").onclick = async () => {
  let o =
      h("#ocsel").value === "cur"
        ? [ue]
        : h("#ocsel").value === "sel" && He.size
        ? [...He].sort((d, l) => d - l)
        : [...Array(j.countPages()).keys()],
    n = h("#ocskip").checked,
    r = (d) => {
      h("#ocs").textContent = d;
    };
  ((Ii = !1), (h("#oco").disabled = !0), (window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []));
  let e = 0,
    f = 0,
    p = 0;
  try {
    let d = await tl(r);
    for (let l = 0; l < o.length && !Ii; l++) {
      let g = o[l],
        w = j.loadPage(g);
      if (n && w.toStructuredText().asText().trim().length > 20) {
        p++;
        continue;
      }
      (r(
        `Reading page ${g + 1} (${l + 1} of ${o.length})\u2026` +
          (d.mode === "main" ? " This page may freeze for a few seconds." : ""),
      ),
        await new Promise((L) => setTimeout(L, 60)));
      let D = w.getBounds(),
        I = Math.min(3e3 / (D[2] - D[0]), 3e3 / (D[3] - D[1])),
        E = w.toPixmap(dt.scale(I, I), Q.DeviceGray, !1, !1).asPNG(),
        N = Wc(await d.run(E), I, D);
      N.length &&
        ($c(zt, j, w, N), (f += N.reduce((L, R) => L + R.length, 0)), e++);
    }
    if (((h("#ocp").hidden = !0), !e)) {
      (Le.pop(),
        q(p ? "Those pages already have text." : "No text was found."));
      return;
    }
    (Cn.forEach((l) => URL.revokeObjectURL(l)),
      Cn.clear(),
      (He = new Set()),
      Ke(),
      ro(),
      q(
        `Read ${f} words on ${e} page(s). You can now search, select and edit that text.`,
      ));
  } catch (d) {
    (Le.pop(),
      (h("#oco").disabled = !1),
      (h("#ocs").textContent = "Reading failed: " + d.message));
  }
};

// ---- style runs (keep bold labels, mixed colours etc. when editing/moving a line)
function Rk(r, ch, f, sz, col, q) {
  const B = f.isBold() || !!Rk.fb, key = f.getName() + "|" + sz + "|" + col.join(",") + "|" + B + "|" + f.isItalic();
  let si;
  if (ch === " " && r.sk.length) si = r.sk[r.sk.length - 1];
  else {
    si = r.sty.findIndex((s) => s.key === key);
    if (si < 0) {
      si = r.sty.length;
      // fake bold (outlined letters): the font itself is regular, so don't reuse it or the boldness is lost
      r.sty.push({ key, fo: B && !f.isBold() ? null : f, f: f.getName(), s: sz, col, bold: B, it: f.isItalic() });
    }
  }
  (r.sk.push(si), r.xs.push([q[0], q[2]]));
}
function runsFor(l, nt) {
  const sty = l.sty, sk = l.sk;
  if (!sty || sty.length < 2) return null;
  const old = l.t.trimEnd();
  let p = 0;
  while (p < old.length && p < nt.length && old[p] === nt[p]) p++;
  let s = 0;
  while (s < old.length - p && s < nt.length - p && old[old.length - 1 - s] === nt[nt.length - 1 - s]) s++;
  const removed = old.length - p - s, idx = [];
  for (let i = 0; i < nt.length; i++) {
    if (i < p) idx.push(sk[i]);
    else if (i >= nt.length - s) idx.push(sk[old.length - (nt.length - i)]);
    else idx.push(removed > 0 ? sk[p] : p > 0 ? sk[p - 1] : sk[0]);
  }
  const runs = [];
  for (let i = 0; i < nt.length; i++) {
    const st = sty[idx[i]], last = runs[runs.length - 1];
    if (last && last.si === idx[i]) last.txt += nt[i];
    else runs.push({ si: idx[i], txt: nt[i], size: st.s, col: yi(st.col), fam: st.fam, fo: st.fo, bold: st.bold, it: st.it });
  }
  return runs.length ? runs : null;
}
function initSnap() {
  return { sz: h("#sz").value, fam: h("#fam").value, bd: h("#bd").checked, it: h("#it").checked, cl: h("#cl").value };
}
function styleTouched() {
  const i = se && se.init;
  return !!i && (h("#sz").value !== i.sz || h("#fam").value !== i.fam || h("#bd").checked !== i.bd || h("#it").checked !== i.it || h("#cl").value !== i.cl);
}

// ---- hand the open text editor over to the in-place editor layer (extras.js)
function inlOpen(kind) {
  try {
    const s = se;
    let i;
    if (kind === "add") {
      const sz = parseFloat(h("#sz").value) || 12;
      i = { kind, x: Zr[0], oy: Zr[1] + sz * 0.9, size: sz, lead: sz * 1.2, w0: 0, maxW: ne[2] - 18 - Zr[0], n: 1, font: "", fam: "Helv", lines: [] };
    } else if (kind === "para") {
      i = { kind, x: s.ox, oy: s.oy, size: s.s, lead: s.lead, w0: s.w, maxW: s.w, n: s.ls.length, box: s.b, font: s.ls[0].f || "", fam: s.fam,
        lines: s.ls.map((l) => ({ oy: l.oy, s: l.s, t: l.t.trim(), xs: l.xs })) };
    } else {
      const g = Gn(s);
      i = { kind, x: s.ox, oy: s.oy, size: s.s, lead: s.s * 1.2, w0: g[2] - s.ox, maxW: ne[2] - 18 - s.ox, n: 1, box: g, font: s.f || "", fam: s.fam,
        lines: [{ oy: s.oy, s: s.s, t: s.t.trimEnd(), xs: s.xs, sk: s.sk, sty: (s.sty || []).map((x) => ({ bold: x.bold, it: x.it, col: Qr(x.col), s: x.s, f: x.f, fam: x.fam })) }] };
    }
    (kind === "line" && ((window.__lastLine = s), (i.canPara = !!ld.find((z) => z.ls.length > 1 && z.ls.includes(s))))),
      kind === "para" && (i.canLine = !!window.__lastLine && s.ls.includes(window.__lastLine)),
      (i.bounds = ne), (i.W = Me), (i.H = Ze), (i.ocr = Kr), window.__inl && window.__inl(i);
  } catch (e) {
    console.warn("inline editor", e);
  }
}

// ---- Edit mode: drag a line (or a whole plain paragraph) to move it; touch needs a short press first
let eDr = null;
function eGroup(o) {
  const q = ld.find((z) => z.ls.includes(o));
  return q && q.ls.length > 1 && q.ls.every((l) => !l.sty || l.sty.length < 2) ? q.ls : [o];
}
function eDown(ev, o) {
  if (eDr || !ev.isPrimary || ev.button > 0 || ev.shiftKey || ev.ctrlKey || ev.metaKey || window.__inlBusy) return;
  eDr = { o, grp: eGroup(o), sx: ev.pageX, sy: ev.pageY, mv: !1, dx: 0, dy: 0, touch: ev.pointerType === "touch", armed: ev.pointerType !== "touch" };
  if (eDr.touch) {
    const d = eDr;
    d.tm = setTimeout(() => {
      eDr === d && ((d.armed = !0), eMark(d), navigator.vibrate && navigator.vibrate(12));
    }, 380);
  }
}
function eMark(d) {
  ((d.els = [...h("#boxes").children].filter((e) => e.__ln && d.grp.includes(e.__ln))), d.els.forEach((e) => e.classList.add("drg")));
}
window.addEventListener("pointermove", (ev) => {
  if (!eDr) return;
  const k = Me / Co(), px = ev.pageX - eDr.sx, py = ev.pageY - eDr.sy;
  if (!eDr.armed) {
    Math.hypot(px, py) > 8 && (clearTimeout(eDr.tm), (eDr = null));
    return;
  }
  if (!eDr.mv && Math.hypot(px, py) > 6) ((eDr.mv = !0), eDr.els || eMark(eDr));
  if (!eDr.mv) return;
  const R = eDr.grp.map(Gn),
    gb = [Math.min(...R.map((r) => r[0])), Math.min(...R.map((r) => r[1])), Math.max(...R.map((r) => r[2])), Math.max(...R.map((r) => r[3]))],
    [dx, dy] = sd(eDr.grp.length > 1 ? { b: gb, oy: eDr.grp[0].oy } : eDr.o, px * k, py * k, new Set(eDr.grp));
  ((eDr.dx = dx), (eDr.dy = dy));
  for (const e of eDr.els) e.style.transform = `translate(${dx / k}px,${dy / k}px)`;
});
h("#pg").addEventListener("touchmove", (ev) => { eDr && eDr.armed && ev.cancelable && ev.preventDefault(); }, { passive: !1 });
h("#pg").addEventListener("contextmenu", (ev) => { eDr && ev.preventDefault(); });
function eUp(ev) {
  if (!eDr) return;
  const g = eDr;
  if (((eDr = null), clearTimeout(g.tm), g.els && g.els.forEach((e) => e.classList.remove("drg")), !g.mv)) return;
  if ((ad(), (window.__movedAt = Date.now()), ev.type === "pointercancel" || (Math.abs(g.dx) < 0.01 && Math.abs(g.dy) < 0.01))) {
    qe();
    return;
  }
  const m = new Map();
  (g.grp.forEach((l) => m.set("t" + Ce.indexOf(l), [g.dx, g.dy])), $o(m, g.grp.length > 1 ? "Paragraph moved. Save when done." : "Moved. Save when done."));
}
window.addEventListener("pointerup", eUp);
window.addEventListener("pointercancel", eUp);
// ---- floating toolbar asks to switch between one line and the whole paragraph
window.__inlSwitch = () => {
  if (!se) return;
  if (se.para) {
    const i = Ce.indexOf(window.__lastLine);
    i >= 0 && Pu(i);
  } else {
    const q = ld.find((z) => z.ls.includes(se));
    q && ((window.__lastLine = se), ju(q));
  }
};

// ---- small API used by the layout layer (extras.js): pages, zoom, autosave, multi-select
window.__ed = {
  goto(i) {
    j && i >= 0 && i < j.countPages() && i !== ue && ((ue = i), Ke());
  },
  page: () => ue,
  count: () => (j ? j.countPages() : 0),
  bounds: (i) => j.loadPage(i).getBounds(),
  geom: () => ({ b: ne, W: Me, H: Ze }),
  // the current page as RGB pixels at a chosen scale (OCR text style: ink colour and stroke weight)
  pixels(sc) {
    const p = j.loadPage(ue), r = p.toPixmap(dt.scale(sc, sc), Q.DeviceRGB, !1, !1);
    return { d: r.getPixels(), w: r.getWidth(), h: r.getHeight(), st: r.getStride(), b: p.getBounds(), S: sc };
  },
  render(i, w) {
    const p = j.loadPage(i), b = p.getBounds(), s = Math.max(0.05, w / (b[2] - b[0]));
    return URL.createObjectURL(new Blob([p.toPixmap(dt.scale(s, s), Q.DeviceRGB, !1, !0).asPNG()], { type: "image/png" }));
  },
  zoom: (z) => (z == null ? Fn : Si(z)),
  snap: () => kt(),
  enc: () => Lo,
  movePage(from, to) {
    const n = j.countPages();
    if (from === to || from < 0 || to < 0 || from >= n || to >= n) return;
    const a = [...Array(n).keys()], [x] = a.splice(from, 1);
    a.splice(to, 0, x);
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []), j.rearrangePages(a), (ue = a.indexOf(ue)), Ke(), q("Page moved. Save when done."));
    } catch (e) {
      (Le.pop(), q("Couldn't move the page: " + e.message));
    }
  },
  selectRect(r, add) {
    const hit = (b) => b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1];
    (pe !== "select" && h("[data-m=select]").click(), add || (Be = new Set()));
    (Ce.forEach((l, i) => hit(Gn(l)) && Be.add("t" + i)), Rt.forEach((o, i) => hit(o.r) && Be.add("i" + i)), qe());
    q(Be.size ? Be.size + " selected. Drag one to move them all, or use the buttons below." : "Nothing there to select");
  },
  selectToggle(k) {
    (pe !== "select" && h("[data-m=select]").click(), Be.has(k) ? Be.delete(k) : Be.add(k), qe(), q(Be.size + " selected"));
  },
};

// ---- phase 2: nudge, copy / paste / duplicate, hit testing (used by extras.js)
var CBd = null;
const itemDesc = (k, dx, dy) => {
  if (k[0] === "t") { const l = Ce[+k.slice(1)], r = Gn(l); return { t: 1, s: l.t.trim(), r: [r[0] + dx, r[1] + dy, r[2] + dx, r[3] + dy] }; }
  const r = Rt[+k.slice(1)].r; return { t: 0, r: [r[0] + dx, r[1] + dy, r[2] + dx, r[3] + dy] };
};
function reselect(want) {
  const got = new Set();
  for (const w of want) {
    let best = null, bd = 1e9;
    const list = w.t ? Ce.map((l, i) => ["t" + i, Gn(l), l.t.trim()]) : Rt.map((o, i) => ["i" + i, o.r, ""]);
    for (const [k, r, t] of list) {
      if (got.has(k)) continue;
      const d = Math.abs(r[0] - w.r[0]) + Math.abs(r[1] - w.r[1]) + (w.t ? 0 : Math.abs(r[2] - w.r[2]) + Math.abs(r[3] - w.r[3]));
      const ok = w.t ? (t === w.s || (t && (w.s.indexOf(t) >= 0 || t.indexOf(w.s) >= 0))) && d < 6 : d < 3;
      if (ok && d < bd) { bd = d; best = k; }
    }
    best && got.add(best);
  }
  Be = got; qe();
}
Object.assign(window.__ed, {
  mode: () => pe,
  setMode(m) { pe !== m && h("[data-m=" + m + "]").click(); },
  sel: () => [...Be],
  setSel(keys) { pe !== "select" && h("[data-m=select]").click(); Be = new Set(keys); qe(); },
  hit(x, y) {
    const inR = (r, p) => x >= r[0] - p && x <= r[2] + p && y >= r[1] - p && y <= r[3] + p;
    for (let i = 0; i < Ce.length; i++) if (inR(Gn(Ce[i]), 0.5)) return "t" + i;
    const pa = (ne[2] - ne[0]) * (ne[3] - ne[1]);
    for (let i = Rt.length - 1; i >= 0; i--) { const r = Rt[i].r; if (inR(r, 0) && (r[2] - r[0]) * (r[3] - r[1]) < 0.6 * pa) return "i" + i; }
    return null;
  },
  nudge(dx, dy) {
    if (!Be.size || !j) return false;
    const want = [...Be].map((k) => itemDesc(k, dx, dy)), m = new Map();
    for (const k of Be) m.set(k, [dx, dy]);
    $o(m, "Moved. Save when done. Arrow keys nudge, Shift+arrow moves 10 pt.");
    pe === "select" && reselect(want);
    return true;
  },
  copy(cut) {
    if (!Be.size || !j) return 0;
    const L = ki(j.loadPage(ue)), keys = [...Be];
    const items = keys.map((k) => {
      const i = +k.slice(1);
      return k[0] === "t" ? { t: 1, p: eo(Ce[i], 0, 0), r: Gn(Ce[i]), s: Ce[i].t.trim() } : { t: 0, img: L[i].img, m: L[i].m, r: [...Rt[i].r] };
    });
    const txt = items.filter((o) => o.t).sort((a, b) => a.r[1] - b.r[1] || a.r[0] - b.r[0]).map((o) => o.s).join("\n");
    CBd = { pg: ue, ver: window.__docVer, items, n: 0 };
    try { txt && navigator.clipboard && navigator.clipboard.writeText(txt).catch(() => {}); } catch {}
    if (cut) { const m = new Map(); for (const k of keys) m.set(k, null); $o(m, "Cut " + keys.length + (keys.length > 1 ? " items" : " item") + ". Ctrl+V to paste."); }
    else q("Copied " + items.length + (items.length > 1 ? " items" : " item") + ". Ctrl+V to paste, Ctrl+D duplicates.");
    return items.length;
  },
  hasClip: () => !!CBd,
  paste(at) {
    if (!CBd || !j) return 0;
    const B = [Math.min(...CBd.items.map((o) => o.r[0])), Math.min(...CBd.items.map((o) => o.r[1]))];
    let dx = 0, dy = 0;
    if (at) {
      const R = Math.max(...CBd.items.map((o) => o.r[2])), Bt = Math.max(...CBd.items.map((o) => o.r[3]));
      dx = Math.max(ne[0] - B[0], Math.min(at[0] - B[0], ne[2] - 4 - R)); dy = Math.max(ne[1] - B[1], Math.min(at[1] - B[1], ne[3] - 4 - Bt));
    }
    else if (CBd.pg === ue) { CBd.n++; dx = dy = 12 * CBd.n; }
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []));
      const pg = j.loadPage(ue), want = [];
      for (const o of CBd.items) {
        const N = [o.r[0] + dx, o.r[1] + dy, o.r[2] + dx, o.r[3] + dy];
        if (o.t) { const E = { ...o.p, ox: o.p.ox + dx, oy: o.p.oy + dy }; br(zt, j, pg, E); want.push({ t: 1, s: o.s, r: N }); }
        else { Wo(pg, Uo(pg, j.addImage(o.img)), xd(o.m, o.r, N)); want.push({ t: 0, r: N }); }
      }
      Ke();
      h("[data-m=select]").click(); reselect(want);
      q("Pasted. Drag or use the arrow keys to place it. Save when done.");
      return want.length;
    } catch (e) { (Le.pop(), Ke(), q("Couldn't paste: " + e.message)); return 0; }
  },
  dup() { const keep = CBd; if (!this.copy()) return 0; CBd.n = 0; const n = this.paste(); CBd = keep || CBd; return n; },
  del() { Be.size && h("#sdel").click(); },
});

// ---- phase 3: markups (move/resize/edit), links, whiteout, radio groups
var RG = null;
function addRadio(rect, name) {
  const page = j.loadPage(ue), pobj = page.getObject(), root = j.getTrailer().get("Root");
  let af = root.get("AcroForm");
  (!af || af.isNull()) && ((af = j.newDictionary()), root.put("AcroForm", af));
  let fields = af.get("Fields");
  (!fields || fields.isNull()) && ((fields = j.newArray()), af.put("Fields", fields));
  const N = (v) => j.newName(v), S = (v) => j.newString(v), A = (v) => { const a = j.newArray(); v.forEach((x) => a.push(x)); return a; };
  let parent = null;
  for (let i = 0; i < fields.length; i++) { const f = fields.get(i); try { if (f.get("T").asString() === name) { parent = f; break; } } catch {} }
  if (!parent) {
    const pd = j.newDictionary();
    (pd.put("FT", N("Btn")), pd.put("Ff", (1 << 15) | (1 << 14)), pd.put("T", S(name)), pd.put("V", N("Off")), pd.put("Kids", j.newArray()));
    parent = j.addObject(pd); fields.push(parent);
  }
  const kids = parent.get("Kids"), k = kids.length + 1, on = "Choice" + k;
  const inv = dt.invert(page.getTransform()), P = (x, y) => [inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5]];
  const a = P(rect[0], rect[1]), b = P(rect[2], rect[3]), R = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
  const w = R[2] - R[0], hh = R[3] - R[1], cx = w / 2, cy = hh / 2, r0 = Math.min(w, hh) / 2 - 0.75, r1 = r0 * 0.5, c = 0.5523;
  const circ = (r, op) => `${cx + r} ${cy} m ${cx + r} ${cy + r * c} ${cx + r * c} ${cy + r} ${cx} ${cy + r} c ${cx - r * c} ${cy + r} ${cx - r} ${cy + r * c} ${cx - r} ${cy} c ${cx - r} ${cy - r * c} ${cx - r * c} ${cy - r} ${cx} ${cy - r} c ${cx + r * c} ${cy - r} ${cx + r} ${cy - r * c} ${cx + r} ${cy} c ${op}\n`;
  const mk = (body) => { const d = j.newDictionary(); (d.put("Type", N("XObject")), d.put("Subtype", N("Form")), d.put("BBox", A([0, 0, w, hh]))); return j.addStream(body, d); };
  const off = mk("q 1 g 0 G 1 w " + circ(r0, "B") + "Q"), onS = mk("q 1 g 0 G 1 w " + circ(r0, "B") + "0 g " + circ(r1, "f") + "Q");
  const ap = j.newDictionary(), nd = j.newDictionary();
  (nd.put("Off", off), nd.put(on, onS), ap.put("N", nd));
  const wd = j.newDictionary(), mkd = j.newDictionary();
  (mkd.put("BC", A([0, 0, 0])), mkd.put("BG", A([1, 1, 1])), mkd.put("CA", S("l")));
  (wd.put("Type", N("Annot")), wd.put("Subtype", N("Widget")), wd.put("F", 4), wd.put("Rect", A(R)), wd.put("Parent", parent), wd.put("AS", N("Off")), wd.put("MK", mkd), wd.put("AP", ap), wd.put("DA", S("/ZaDb 0 Tf 0 g")));
  const wref = j.addObject(wd); kids.push(wref);
  let annots = pobj.get("Annots");
  (!annots || annots.isNull()) && ((annots = j.newArray()), pobj.put("Annots", annots));
  annots.push(wref);
  RG = { name, pg: ue, n: k };
}
const markList = (pg) => pg.getAnnotations().filter((r) => !["Link", "Popup", "Widget", "Redact"].includes(r.getType()));
const mapPt = (f, t) => { const sx = (t[2] - t[0]) / Math.max(1e-3, f[2] - f[0]), sy = (t[3] - t[1]) / Math.max(1e-3, f[3] - f[1]); return (x, y) => [t[0] + (x - f[0]) * sx, t[1] + (y - f[1]) * sy]; };
function xformAnnot(a, from, to) {
  const M = mapPt(from, to), mp = (p) => M(p[0], p[1]);
  if (a.hasInkList()) a.setInkList(a.getInkList().map((st) => st.map(mp)));
  else if (a.hasLine()) { const l = a.getLine(); a.setLine(mp(l[0]), mp(l[1])); }
  else if (a.hasQuadPoints()) a.setQuadPoints(a.getQuadPoints().map((q) => { const o = []; for (let i = 0; i < 8; i += 2) o.push(...M(q[i], q[i + 1])); return o; }));
  else if (a.hasVertices()) a.setVertices(a.getVertices().map(mp));
  else if (a.hasRect()) { const r = a.getRect(), p = M(r[0], r[1]), q2 = M(r[2], r[3]); a.setRect(a.getType() === "Text" ? [p[0], p[1], p[0] + (r[2] - r[0]), p[1] + (r[3] - r[1])] : [p[0], p[1], q2[0], q2[1]]); }
  a.update();
}
Object.assign(window.__ed, {
  tool: () => xe,
  setTool: (t) => { pe !== "draw" && h("[data-m=draw]").click(); Ai(t); },
  pageRect: () => [...ne],
  marks(all) {
    const out = [], pages = all ? [...Array(j.countPages()).keys()] : [ue];
    for (const pi of pages) {
      let list = []; try { list = markList(j.loadPage(pi)); } catch {}
      list.forEach((a, i) => { let c = ""; try { c = a.getContents() || ""; } catch {} let au = ""; try { au = a.getAuthor() || ""; } catch {} let wo = !1; try { wo = a.getType() === "Square" && a.getBorderWidth() === 0 && a.hasInteriorColor(); } catch {} out.push({ p: pi, i, t: a.getType(), r: a.getBounds(), c, au, wo }); });
    }
    return out;
  },
  selMark(i) { pe !== "draw" && h("[data-m=draw]").click(); xe !== "sel" && Ai("sel"); Qn = i; h("#dsel").hidden = i < 0; qe(); },
  selected: () => (pe === "draw" && xe === "sel" ? Qn : -1),
  markEdit(pi, i, fn, msg) {
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []));
      const a = markList(j.loadPage(pi))[i]; if (!a) throw new Error("mark not found");
      fn(a, j.loadPage(pi)); Ke(); q(msg || "Updated. Save when done."); return true;
    } catch (e) { (Le.pop(), Ke(), q("Failed: " + e.message)); return false; }
  },
  markMove(i, to) { const keep = i; return this.markEdit(ue, i, (a) => xformAnnot(a, a.getBounds(), to), "Mark moved. Save when done.") && (this.selMark(keep), !0); },
  markText(pi, i, t) { return this.markEdit(pi, i, (a) => { a.setContents(t); a.update(); }, "Note updated. Save when done."); },
  markDel(pi, i) { return this.markEdit(pi, i, (a, pg) => pg.deleteAnnotation(a), "Mark deleted. Save when done."); },
  links(pi) { const pg = j.loadPage(pi == null ? ue : pi); return pg.getLinks().map((l, i) => ({ i, r: l.getBounds(), u: l.getURI(), ext: l.isExternal() })); },
  linkAdd(r, u) {
    try { ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []), j.loadPage(ue).createLink(r, u), Ke(), q("Link added. Save when done.")); return true; }
    catch (e) { (Le.pop(), Ke(), q("Couldn't add the link: " + e.message)); return false; }
  },
  linkDel(i, thenAdd) {
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []));
      const pg = j.loadPage(ue), l = pg.getLinks()[i]; pg.deleteLink(l);
      thenAdd && pg.createLink(thenAdd[0], thenAdd[1]);
      (Ke(), q(thenAdd ? "Link updated. Save when done." : "Link removed. Save when done.")); return true;
    } catch (e) { (Le.pop(), Ke(), q("Failed: " + e.message)); return false; }
  },
  whiteout(r, rgb) {
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []));
      // a filled box mark (not drawn into the page), so Select / move can move or delete it
      const c = rgb || [1, 1, 1], a = j.loadPage(ue).createAnnotation("Square");
      (a.setRect(r), a.setBorderWidth(0), a.setColor(c), a.setInteriorColor(c), a.update());
      (Ke(), q("Covered. The text underneath is still in the file; use Redact to remove it for good. Save when done.")); return true;
    } catch (e) { (Le.pop(), Ke(), q("Failed: " + e.message)); return false; }
  },
  sigImage: (blob) => Md(blob),
});

// ---- v23: redact every match of the Find box (true removal)
window.__ed.redactMatches = (black) => {
  tr();
  if (!St.length) { q("Nothing found to redact"); return 0; }
  try {
    ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []));
    const pages = [...new Set(St.map((m) => m.p))];
    let n = 0;
    for (const pi of pages) {
      const f = j.loadPage(pi), ls = Ei(f), rects = [];
      for (const l of ls) {
        const re = hd(), g = Gn(l); let m;
        while ((m = re.exec(l.t)) !== null) {
          if (!m[0].length) { re.lastIndex++; continue; }
          const a = l.xs && l.xs[m.index], b = l.xs && l.xs[m.index + m[0].length - 1];
          rects.push(a && b ? [a[0] - 0.5, g[1], b[1] + 0.5, g[3]] : g);
        }
      }
      if (!rects.length) continue;
      for (const r of rects) f.createAnnotation("Redact").setRect(r);
      f.applyRedactions(!!black, 2, 0, 0);
      black || ko(zt, j, f, rects.map((r) => ({ c: [1, 1, 1], x0: r[0], y0: r[1], x1: r[2], y1: r[3] })), []);
      n += rects.length;
    }
    (Ke(), tr(), qe(), q(`Redacted ${n} match${n > 1 ? "es" : ""} on ${pages.length} page(s). The text is gone from the file. Save when done.`));
    return n;
  } catch (e) { (Le.pop(), Ke(), q("Redaction failed: " + e.message)); return 0; }
};
window.__ed.findCount = () => tr();
window.__ed.selPages = () => nr();
window.__ed.fileName = () => Fo;
window.__ed.download = (name, bytes) => Ed(name, bytes);
window.__ed.split = (groups) => groups.map((g) => { const n = new ot(); g.forEach((i) => n.graftPage(-1, j, i)); return n.saveToBuffer("garbage=deduplicate,compress").asUint8Array(); });

// ---- v23: picture tools (rotate, flip, fade, crop) for the selected picture
function WoA(o, n, r, alpha) {
  let e = o.getObject(), f = [1, 0, 0, -1, 0, 1], p = dt.invert(o.getTransform()), d = dt.concat(dt.concat(f, r), p), gs = "";
  if (alpha != null && alpha < 0.999) {
    let res = e.getInheritable("Resources"); (!res || res.isNull()) && ((res = j.newDictionary()), e.put("Resources", res));
    let G = res.get("ExtGState"); (!G || G.isNull()) && ((G = j.newDictionary()), res.put("ExtGState", G));
    const k = "GSi" + Math.round(alpha * 100), A = j.newDictionary(); (A.put("ca", alpha), A.put("CA", alpha), G.put(k, A)); gs = `/${k} gs `;
  }
  const l = j.addStream(`q ${gs}${d.map((w) => +w.toFixed(5)).join(" ")} cm /${n} Do Q\n`, j.newDictionary()), g = e.get("Contents");
  if (g && g.isArray()) g.push(l); else { const w = j.newArray(); (g && !g.isNull() && w.push(g), w.push(l), e.put("Contents", w)); }
}
const imgSel = () => (Ve ? Ve.k : -1);
function imgDo(fn, msg) {
  const o = Ve; if (!o) return;
  Ho((r) => { const e = ki(r)[o.k]; Ri(r, o.r0); fn(r, e, o); }, msg);
  if (/failed/.test(h("#st").textContent)) return;
  pe !== "img" && h("[data-m=img]").click();
  Rt.length && Dd(Rt.length - 1);
  q(msg + " The picture is still selected.");
}
Object.assign(window.__ed, {
  imgSel,
  imgRotate(deg) {
    imgDo((r, e, o) => {
      const c = [(o.r0[0] + o.r0[2]) / 2, (o.r0[1] + o.r0[3]) / 2], t = (deg * Math.PI) / 180, C = Math.cos(t), S = Math.sin(t);
      const A = dt.concat(dt.concat([1, 0, 0, 1, -c[0], -c[1]], [C, S, -S, C, 0, 0]), [1, 0, 0, 1, c[0], c[1]]);
      Wo(r, Uo(r, j.addImage(e.img)), dt.concat(e.m, A));
    }, "Picture rotated. Save when done.");
  },
  imgFlip(hz) {
    imgDo((r, e, o) => {
      const c = [(o.r0[0] + o.r0[2]) / 2, (o.r0[1] + o.r0[3]) / 2];
      const A = dt.concat(dt.concat([1, 0, 0, 1, -c[0], -c[1]], hz ? [-1, 0, 0, 1, 0, 0] : [1, 0, 0, -1, 0, 0]), [1, 0, 0, 1, c[0], c[1]]);
      Wo(r, Uo(r, j.addImage(e.img)), dt.concat(e.m, A));
    }, "Picture flipped. Save when done.");
  },
  imgFade(alpha) { imgDo((r, e) => WoA(r, Uo(r, j.addImage(e.img)), e.m, alpha), "Picture opacity set to " + Math.round(alpha * 100) + " %. Save when done."); },
  imgPNG() {
    const o = Ve; if (!o) return null;
    const e = ki(j.loadPage(ue))[o.k]; let pm = e.img.toPixmap();
    try { const cs = pm.getColorSpace(); cs && !cs.isRGB() && !cs.isGray() && (pm = pm.convertToColorSpace(Q.DeviceRGB)); } catch {}
    return { png: pm.asPNG().slice(), w: e.w, h: e.h, m: [...e.m], alpha: (() => { try { return pm.getAlpha(); } catch { return 0; } })() };
  },
  // crop: f = [x0,y0,x1,y1] as fractions of the picture (0..1, top-left origin); bytes = the cropped picture
  imgCrop(bytes, f) {
    let im; try { im = new it(bytes); } catch { q("Couldn't crop that picture"); return; }
    imgDo((r, e) => Wo(r, Uo(r, j.addImage(im)), dt.concat([f[2] - f[0], 0, 0, f[3] - f[1], f[0], f[1]], e.m)), "Picture cropped. Save when done.");
  },
});

// ---- v23: stamps, bookmarks, form tools, page size
const toMediaBox = (pg) => { const o = pg.getObject(); let mb = o.getInheritable("MediaBox"); return mb && !mb.isNull() ? [0, 1, 2, 3].map((i) => mb.get(i).asNumber()) : [0, 0, 612, 792]; };
Object.assign(window.__ed, {
  // document details (title, author, ... and facts about the file)
  meta() {
    const g = (k) => { try { return j.getMetaData(k) || ""; } catch { return ""; } };
    let b = [0, 0, 0, 0]; try { b = j.loadPage(ue).getBounds(); } catch {}
    return { title: g("info:Title"), author: g("info:Author"), subject: g("info:Subject"), keywords: g("info:Keywords"), creator: g("info:Creator"), producer: g("info:Producer"),
      created: g("info:CreationDate"), modified: g("info:ModDate"), format: g("format"), encryption: g("encryption"), pages: j.countPages(), w: b[2] - b[0], h: b[3] - b[1], name: Fo, locked: !!Lo };
  },
  setMeta(m) {
    (window.__docVer = (window.__docVer || 0) + 1, Le.push(kt())), (Ot = []);
    for (const [k, v] of Object.entries(m)) j.setMetaData("info:" + k, v);
    capUndo();
  },
  stampAdd(rect, name, rgb) {
    return cn((pg) => yr(pg, "Stamp", (a) => { (a.setRect(rect), a.setIcon(name), rgb && a.setColor(rgb)); }), "Stamp added. Use Select / move to move or resize it. Save when done."), !0;
  },
  outline() {
    const f = (a, l) => (a || []).flatMap((o) => [{ lvl: l, t: o.title || "", p: o.page == null ? -1 : o.page }, ...f(o.down, l + 1)]);
    try { return f(j.loadOutline(), 0); } catch { return []; }
  },
  setOutline(flat, msg) {
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []));
      const it0 = j.outlineIterator(); while (it0.item()) it0.delete();
      const root = { kids: [] }, stack = [root];
      for (const n of flat) { const lvl = Math.max(0, Math.min(n.lvl, stack.length - 1)); stack.length = lvl + 1; const node = { n, kids: [] }; stack[lvl].kids.push(node); stack.push(node); }
      const add = (kids, path) => {
        if (!kids.length) return;
        const it = j.outlineIterator();
        for (const k of path) { for (let i = 0; i < k; i++) it.next(); it.down(); }
        for (const c of kids) it.insert({ title: c.n.t, uri: c.n.p >= 0 ? "#page=" + (c.n.p + 1) : "", open: !0 });
        kids.forEach((c, i) => add(c.kids, [...path, i]));
      };
      add(root.kids, []);
      q(msg || "Bookmarks updated. Save when done."); return !0;
    } catch (e) { (Le.pop(), q("Couldn't change bookmarks: " + e.message)); return !1; }
  },
  fields() { try { return j.loadPage(ue).getWidgets().map((w, i) => { const o = w.getObject(); let ff = 0; try { ff = (o.getInheritable ? o.getInheritable("Ff") : o.get("Ff")).asNumber() || 0; } catch {} let da = ""; try { da = o.getInheritable("DA").asString(); } catch {} return { i, t: w.getFieldType(), name: w.getName(), r: w.getBounds(), ro: !!(ff & 1), req: !!(ff & 2), ml: !!(ff & 4096), fs: +((da.match(/([\d.]+)\s+Tf/) || [])[1] || 0) }; }); } catch { return []; } },
  fieldSet(i, o) {
    return cn((pg) => {
      const w = pg.getWidgets()[i], d = w.getObject(), par = d.get("Parent");
      const T = d.get("T"); const holder = T && !T.isNull() ? d : par && !par.isNull() ? par : d;
      o.name != null && o.name.trim() && holder.put("T", j.newString(o.name.trim()));
      let ff = 0; try { ff = holder.get("Ff").asNumber() || 0; } catch {}
      ff = o.ro ? ff | 1 : ff & ~1; ff = o.req ? ff | 2 : ff & ~2;
      w.getFieldType() === "text" && (ff = o.ml ? ff | 4096 : ff & ~4096);
      holder.put("Ff", ff);
      if (o.fs != null && w.getFieldType() !== "checkbox" && w.getFieldType() !== "radiobutton") { let da = ""; try { da = d.getInheritable("DA").asString(); } catch {} da = /[\d.]+\s+Tf/.test(da) ? da.replace(/[\d.]+(\s+Tf)/, o.fs + "$1") : `/Helv ${o.fs} Tf 0 g`; d.put("DA", j.newString(da)); }
      w.update();
    }, "Field updated. Save when done."), !0;
  },
  detectFields() {
    const pg = j.loadPage(ue), sd = Sd(pg), ws = pg.getWidgets().map((w) => w.getBounds()), lines = Ce;
    const ov = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    const tabR = Yt.map((t) => { const tm = t[0].tm; return tm && tm.ruled ? [tm.x0 - 2, tm.top - 2, tm.x1 + 2, tm.bottom + 2] : null; }).filter(Boolean);
    const out = [], taken = [...ws];
    const push = (kind, r) => { if (taken.some((x) => ov(x, r)) || tabR.some((x) => ov(x, r))) return; taken.push(r); out.push([kind, r]); };
    for (const b of sd.sq) b[2] - b[0] <= 22 && push("check", [b[0] + 0.5, b[1] + 0.5, b[2] - 0.5, b[3] - 0.5]);
    for (const l of sd.hr) {
      if (l.x1 - l.x0 < 40 || l.w > 2.5) continue;
      if (lines.some((t) => t.b[3] > l.y - 3 && t.b[1] < l.y - 1 && t.b[0] < l.x1 - 4 && t.b[2] > l.x0 + 4 && !/^[_\s.]+$/.test(t.t))) continue;
      let top = l.y - 16; for (const t of lines) t.b[2] > l.x0 && t.b[0] < l.x1 && t.b[3] <= l.y - 1 && t.b[3] > top && (top = t.b[3] + 1);
      l.y - top >= 8 && push("text", [l.x0, top, l.x1, l.y - 0.8]);
    }
    for (const t of lines) {
      const re = /_{5,}|\.{8,}/g; let m;
      while ((m = re.exec(t.t))) { const a = t.xs && t.xs[m.index], b2 = t.xs && t.xs[m.index + m[0].length - 1]; a && b2 && push("text", [a[0], t.oy - t.s * 1.05, b2[1], t.oy + t.s * 0.1]); }
    }
    if (!out.length) { q("No blank lines or boxes found to turn into fields on this page"); return 0; }
    try {
      ((window.__docVer = (window.__docVer || 0) + 1), Le.push(kt()), (Ot = []));
      const used = new Set(); try { for (let pi = 0; pi < j.countPages(); pi++) j.loadPage(pi).getWidgets().forEach((w) => used.add(w.getName())); } catch {}
      const nm = (b) => { let i = 1; while (used.has(b + i)) i++; used.add(b + i); return b + i; };
      for (const [k, r] of out) Qu(k, r, { name: nm(k === "check" ? "check" : "text") });
      Bo(kt(), !0); ji("fill");
      q(`Added ${out.length} field${out.length > 1 ? "s" : ""} (${out.filter((x) => x[0] === "text").length} text, ${out.filter((x) => x[0] === "check").length} checkbox). Tap one to fill it in; Undo removes them.`);
      return out.length;
    } catch (e) { (Le.pop(), q("Couldn't add fields: " + e.message)); return 0; }
  },
  pageSize(W, H, fit, pages) {
    const list = pages || nr();
    dn(() => {
      for (const i of list) {
        const pg = j.loadPage(i), o = pg.getObject(), mb = toMediaBox(pg);
        let cb = o.getInheritable("CropBox"); const box = cb && !cb.isNull() ? [0, 1, 2, 3].map((k) => cb.get(k).asNumber()) : mb;
        const rot = ((o.getInheritable("Rotate") && !o.getInheritable("Rotate").isNull() ? o.getInheritable("Rotate").asNumber() : 0) % 360 + 360) % 360;
        const w = box[2] - box[0], hh = box[3] - box[1], land = rot === 90 || rot === 270 ? hh > w : w > hh;
        let PW = Math.min(W, H), PH = Math.max(W, H); land && ([PW, PH] = [PH, PW]); (rot === 90 || rot === 270) && ([PW, PH] = [PH, PW]);
        const sc = fit ? Math.min(PW / w, PH / hh) : 1, tx = (PW - w * sc) / 2 - box[0] * sc, ty = (PH - hh * sc) / 2 - box[1] * sc;
        const A = (v) => { const a = j.newArray(); v.forEach((x) => a.push(x)); return a; };
        const pre = j.addStream(`q ${+sc.toFixed(5)} 0 0 ${+sc.toFixed(5)} ${+tx.toFixed(3)} ${+ty.toFixed(3)} cm\n`, j.newDictionary()), post = j.addStream("\nQ\n", j.newDictionary());
        const c = o.get("Contents"), arr = j.newArray(); arr.push(pre);
        if (c && c.isArray()) for (let k = 0; k < c.length; k++) arr.push(c.get(k)); else c && !c.isNull() && arr.push(c);
        arr.push(post); o.put("Contents", arr);
        o.put("MediaBox", A([0, 0, +PW.toFixed(2), +PH.toFixed(2)]));
        for (const k of ["CropBox", "TrimBox", "BleedBox", "ArtBox"]) o.delete(k);
        const an = o.get("Annots");
        if (an && an.isArray()) for (let k = 0; k < an.length; k++) {
          const a = an.get(k), tr2 = (key, nested) => { const v = a.get(key); if (!v || !v.isArray()) return; const f = (arr2) => { for (let m2 = 0; m2 + 1 < arr2.length; m2 += 2) { arr2.put(m2, arr2.get(m2).asNumber() * sc + tx); arr2.put(m2 + 1, arr2.get(m2 + 1).asNumber() * sc + ty); } }; if (nested) for (let m2 = 0; m2 < v.length; m2++) f(v.get(m2)); else f(v); };
          tr2("Rect"); tr2("QuadPoints"); tr2("Vertices"); tr2("L"); tr2("CL"); tr2("InkList", !0);
        }
      }
    }, `Page size changed on ${list.length} page${list.length > 1 ? "s" : ""}`);
  },
  allPages: () => [...Array(j.countPages()).keys()],
});

// ---- runs from the in-place editor: [{t, si, b, i, u, c}] -> drawable runs aligned to the final (possibly wrapped) text
function fmtRuns(sl, Rn, f, txt) {
  const S = sl && sl.sty ? sl.sty : null, chars = [];
  for (const q of Rn) for (const ch of q.t) chars.push([ch, q]);
  if (!chars.length) return null;
  const out = [];
  let k = 0;
  for (const ch of txt) {
    if (ch === "\n" && k < chars.length && (chars[k][0] === " " || chars[k][0] === "\n")) { out.push([ch, chars[k][1]]); k++; continue; }
    while (k < chars.length && chars[k][0] !== ch && /\s/.test(chars[k][0])) k++;
    const q = k < chars.length ? chars[k][1] : chars[chars.length - 1][1];
    (k++, out.push([ch, q]));
  }
  const style = (q) => {
    const s = q.si >= 0 && S && S[q.si];
    const o = s ? { size: s.s, col: yi(s.col), fam: fm(s.f, s.fam), fo: s.fo, bold: s.bold, it: s.it } : { size: f.size, col: f.col, fam: f.fam, fo: f.fo, bold: f.bold, it: f.it };
    q.b != null && q.b !== o.bold && ((o.bold = q.b), (o.fo = null));
    q.i != null && q.i !== o.it && ((o.it = q.i), (o.fo = null));
    q.c && (o.col = [1, 3, 5].map((p) => parseInt(q.c.substr(p, 2), 16) / 255));
    o.ul = q.u != null ? q.u : !!f.ul;
    return o;
  };
  const runs = [];
  for (const [ch, q] of out) {
    const last = runs[runs.length - 1];
    last && last.q === q ? (last.txt += ch) : runs.push({ q, txt: ch, ...style(q) });
  }
  return runs;
}
function sliceRuns(rs, a, b) {
  const out = [];
  let pos = 0;
  for (const u of rs) {
    const s = pos, e2 = pos + u.txt.length;
    pos = e2;
    if (e2 <= a || s >= b) continue;
    out.push({ ...u, txt: u.txt.slice(Math.max(0, a - s), Math.min(u.txt.length, b - s)) });
  }
  return out.filter((u) => u.txt.length);
}
