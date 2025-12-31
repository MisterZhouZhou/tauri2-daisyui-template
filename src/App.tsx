import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    if (!name) return;
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <div className="min-h-screen bg-base-200 flex flex-col font-sans" data-theme="light">
      {/* 顶部导航 */}
      <div className="navbar bg-base-100 shadow-md px-4 sm:px-8 z-10">
        <div className="flex-1">
          <a className="text-xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent uppercase tracking-tight">
            Tauri + DaisyUI
          </a>
        </div>
        <div className="flex-none gap-4">
          <div className="badge badge-outline gap-2 p-3 font-medium">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
            Tauri 2.0
          </div>
          <div className="badge badge-outline gap-2 p-3 font-medium">
            React 19
          </div>
        </div>
      </div>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="card lg:card-side bg-base-100 shadow-2xl max-w-5xl w-full border border-base-300">
          {/* 左侧：品牌展示 */}
          <figure className="bg-base-200 p-12 flex flex-col gap-10 justify-center items-center lg:w-2/5 border-b lg:border-b-0 lg:border-r border-base-300">
            <div className="flex flex-wrap justify-center gap-8">
              <a href="https://vite.dev" target="_blank" className="logo">
                <img src="/vite.svg" className="w-16 h-16 drop-shadow-lg" alt="Vite logo" />
              </a>
              <a href="https://tauri.app" target="_blank" className="logo">
                <img src="/tauri.svg" className="w-16 h-16 drop-shadow-lg" alt="Tauri logo" />
              </a>
              <a href="https://react.dev" target="_blank" className="logo">
                <img src={reactLogo} className="w-16 h-16 drop-shadow-lg" alt="React logo" />
              </a>
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-extrabold tracking-tighter sm:text-4xl text-base-content">
                桌面应用新范式
              </h2>
              <p className="mt-3 text-base-content/60 font-medium">
                极致速度与极致审美的结合
              </p>
            </div>
          </figure>

          {/* 右侧：操作区域 */}
          <div className="card-body p-10 lg:w-3/5 gap-6">
            <div>
              <h2 className="text-2xl font-bold text-base-content">快速开始</h2>
              <p className="text-base-content/50 mt-1">测试 Rust 与 React 的桥接通信</p>
            </div>

            {/* 输入表单 */}
            <form
              className="form-control w-full space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                greet();
              }}
            >
              <div className="join w-full shadow-lg">
                <input
                  className="input input-bordered join-item w-full focus:input-primary transition-all pr-10"
                  onChange={(e) => setName(e.target.value)}
                  placeholder="请输入您的姓名..."
                  value={name}
                />
                <button type="submit" className="btn btn-primary join-item px-8 font-bold">
                  问候
                </button>
              </div>
            </form>

            {/* 消息回显 */}
            <div className="min-h-[64px] flex items-center">
              {greetMsg && (
                <div className="alert alert-success shadow-sm border-none bg-success/10 text-success font-bold py-3">
                  <svg xmlns="http://www.w3.org/2001/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>{greetMsg}</span>
                </div>
              )}
            </div>

            <div className="divider opacity-50 text-xs font-bold uppercase tracking-widest">DaisyUI 样式测试</div>

            {/* 按钮矩阵 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button className="btn btn-neutral btn-sm shadow-sm">Neutral</button>
              <button className="btn btn-primary btn-sm shadow-sm text-primary-content">Primary</button>
              <button className="btn btn-secondary btn-sm shadow-sm text-secondary-content">Secondary</button>
              <button className="btn btn-accent btn-sm shadow-sm text-accent-content">Accent</button>
              <button className="btn btn-info btn-sm shadow-sm">Info</button>
              <button className="btn btn-success btn-sm shadow-sm">Success</button>
              <button className="btn btn-warning btn-sm shadow-sm">Warning</button>
              <button className="btn btn-error btn-sm shadow-sm">Error</button>
            </div>

            {/* 特性展示 */}
            <div className="mt-4 flex gap-2">
              <div className="badge badge-ghost badge-sm border-base-300">Tailwind 4.0</div>
              <div className="badge badge-ghost badge-sm border-base-300">Hot Reload</div>
              <div className="badge badge-ghost badge-sm border-base-300">Glassmorphism</div>
            </div>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="footer footer-center p-6 bg-base-100 text-base-content/40 text-xs border-t border-base-300">
        <aside>
          <p>© 2024 Built with ❤️ and DaisyUI</p>
        </aside>
      </footer>
    </div>
  );
}

export default App;
