export const runtime = 'edge';
"use client"
import { useState } from 'react';

export default function Home() {
  const [selected, setSelected] = useState("谁会是幸运儿？");
  const [isRolling, setIsRolling] = useState(false);

  const students = ["田好", "高可人", "郭怡辰", "周艺霏", "周煊博", "杨皓程", "国诗杭", "任可盈", "孙百尘", "吕航", "卜一轩", "孙琬淇", "梁朗宁", "郭嘉胤", "吕明颢", "夏梓航", "刘祎琛", "朱楷格", "柳佳乘", "马子涵", "李天歌", "冯喜研", "陈思源", "马腾跃", "孟梓铎", "张楷奇", "那云昊", "周梓琪", "于雯竹", "张雨航", "李雨诺", "于嘉诺", "周禹潼", "李孟哲", "毕士轩", "于欣逸", "李妲", "王禹博", "张月胧", "牛义开", "张一恒", "翟若寻", "李佳轩"]

  const startRoll = () => {
    setIsRolling(true);
    let count = 0;
    const interval = setInterval(() => {
      setSelected(students[Math.floor(Math.random() * students.length)]);
      count++;
      if (count > 20) {
        clearInterval(interval);
        setIsRolling(false);
      }
    }, 100);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
      <h1 className="text-4xl font-bold mb-10">班级点名器</h1>
      <div className="bg-white/20 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-white/30 text-center">
        <div className="text-6xl font-black mb-8 h-20 flex items-center justify-center">
          {selected}
        </div>
        <button 
          onClick={startRoll}
          disabled={isRolling}
          className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold text-xl hover:scale-110 transition-transform active:scale-95 disabled:opacity-50"
        >
          {isRolling ? "正在抽取..." : "开始点名"}
        </button>
      </div>
    </div>
  );
}