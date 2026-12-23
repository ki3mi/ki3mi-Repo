"use client";

import { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { AsciiEdge } from "~/components/ascii/AsciiEdge";

const PROCESSES = [
  "  PID  COMMAND           STATUS  ",
  "    1  react dev         running ",
  "    2  java spring       running ",
  "    3  node express      running ",
  "    4  mysql server      running ",
  "    5  tailwind watch    running ",
  "    6  git               running ",
];

interface SkillDef {
  name: string;
  bar: string;
}

const SKILLS: SkillDef[] = [
  { name: "React", bar: "[████████░░]  80%" },
  { name: "SpringBoot", bar: "[██████░░░░]  60%" },
  { name: "JavaScript", bar: "[████████░░]  80%" },
  { name: "Python", bar: "[██████░░░░]  60%" },
  { name: "CSS", bar: "[████████░░]  80%" },
  { name: "Tailwind", bar: "[████████░░]  80%" },
  { name: "Git", bar: "[██████░░░░]  60%" },
  { name: "MySQL", bar: "[██████░░░░]  60%" },
];

const SKILL_IMG: Record<string, string> = {
  React: "/react.png",
  SpringBoot: "/springboot.png",
  JavaScript: "/javascript.png",
  Python: "/python.png",
  CSS: "/css.png",
  Tailwind: "/tailwindcss.png",
  Git: "/git.png",
  MySQL: "/mysql.png",
};

const PROJECTS = [
  "  Senda-AI",
  "  Nodo-RAG",
  "  MxFood-System",
  "  Tecnology-Store",
  "  TheMazeWarrior",
  "  LAKSHMI",
];

const README_ASCII = [
  " _   _      _ _        __        __         _     _ ",
  "| | | | ___| | | ___   \\ \\      / /__  _ __| | __| |",
  "| |_| |/ _ \\ | |/ _ \\   \\ \\ /\\ / / _ \\| '__| |/ _` |",
  "|  _  |  __/ | | (_) |   \\ V  V / (_) | |  | | (_| |",
  "|_| |_|\\___|_|_|\\___/     \\_/\\_/ \\___/|_|  |_|\\__,_|"
];

interface CommandDef {
  command: string;
  output: string[];
  type: "normal" | "readme";
}

const COMMANDS: CommandDef[] = [
  { command: "ps aux", output: PROCESSES, type: "normal" },
  { command: "cd skills", output: [], type: "normal" },
  { command: "cd projects", output: PROJECTS, type: "normal" },
  { command: "cat readme.md", output: README_ASCII, type: "readme" },
];

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const id = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => clearTimeout(id), { once: true });
  });

function Prompt() {
  return (
    <>
      <span className="text-yellow-accent">ki3mi</span>
      <span className="text-dim-gray">@dev</span>
      <span className="text-matrix-green"> $ </span>
    </>
  );
}

function SkillBar({ skill }: { skill: SkillDef }) {
  const [, filled, empty, percent] = skill.bar.match(/\[(█*)(░*)\]\s*(\S+)/) ?? [];
  return (
    <div className="flex items-center gap-2 text-terminal-gray">
      <span
        className="inline-block w-3 h-3 shrink-0 bg-matrix-green"
        style={{
          mask: `url(${SKILL_IMG[skill.name]}) center/contain no-repeat`,
          WebkitMask: `url(${SKILL_IMG[skill.name]}) center/contain no-repeat`,
        }}
      />
      <span className="w-[72px] shrink-0">{skill.name}</span>
      <span className="whitespace-pre">
        <span className="text-matrix-green">{filled}</span>
        <span className="text-matrix-green/25">{empty}</span>
        <span className="text-yellow-accent"> {percent}</span>
      </span>
    </div>
  );
}

function CommandOutput({ cmd, index }: { cmd: CommandDef; index: number }) {
  if (cmd.type === "readme") {
    return (
      <>
        <div className="text-matrix-green whitespace-pre font-bold leading-tight text-[7px] sm:text-[10px]">
          {cmd.output.join("\n")}
        </div>
        <div className="text-terminal-gray pt-1">
          My name is Jose Ccente, or <span className="text-matrix-green font-bold">ki3mi</span> to my friends
        </div>
      </>
    );
  }
  if (index === 1) return SKILLS.map((skill) => <SkillBar key={skill.name} skill={skill} />);
  return cmd.output.map((line, i) => {
    const [before, after] = line.split("running");
    return (
      <div key={i} className={`whitespace-pre ${line.includes("PID") ? "text-yellow-accent" : "text-terminal-gray"}`}>
        {before}
        {after !== undefined && <span className="text-matrix-green">running</span>}
        {after}
      </div>
    );
  });
}

export function SimulatedTerminal({ started }: { started: boolean }) {
  const [done, setDone] = useState(0);
  const [typing, setTyping] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Solo desplaza la propia terminal, nunca la página.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [done, typing]);

  useEffect(() => {
    if (!started) return;
    if (reduce) {
      setDone(COMMANDS.length);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    const run = async () => {
      setDone(0);
      await wait(450, signal);
      for (let i = 0; i < COMMANDS.length; i++) {
        const { command } = COMMANDS[i];
        for (let c = 1; c <= command.length; c++) {
          setTyping(command.slice(0, c));
          await wait(55, signal);
        }
        await wait(400, signal);
        setTyping("");
        setDone(i + 1);
        await wait(1800, signal);
      }
    };
    void run();
    return () => controller.abort();
  }, [started, reduce]);

  return (
    <div className="lg:[transform:perspective(1100px)_rotateX(3deg)_rotateY(-10deg)] pr-3">
      <div className="relative">
        <AsciiEdge className={started ? "text-matrix-green/35" : "text-matrix-green/15"} />
        <div
          className={`relative border-2 bg-dark-bg font-mono text-[10px] transition-colors duration-300 ${
            started ? "border-matrix-green/60" : "border-matrix-green/25"
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-surface border-b-2 border-inherit select-none">
            <span className="truncate text-terminal-gray">
              <span className={started ? "text-matrix-green" : "text-dim-gray"}>▣</span> ki3mi@dev:~/portfolio
            </span>
            <span aria-hidden className="shrink-0 text-dim-gray">[_][□][×]</span>
          </div>

          <div className="h-[240px] bg-black">
            {started && (
              <div
                ref={bodyRef}
                className="crt-screen crt-power-on terminal-scroll h-full overflow-y-auto overflow-x-hidden p-3 leading-relaxed"
              >
                {COMMANDS.slice(0, done).map((cmd, i) => (
                  <div key={cmd.command} className="mb-2">
                    <div className="text-terminal-gray">
                      <Prompt />
                      {cmd.command}
                    </div>
                    <div className="mt-0.5">
                      <CommandOutput cmd={cmd} index={i} />
                    </div>
                  </div>
                ))}
                <div className="text-terminal-gray">
                  <Prompt />
                  {typing}
                  <span className="animate-blink text-matrix-green">█</span>
                </div>
              </div>
            )}
          </div>

          <div
            className={`flex justify-between px-3 py-0.5 font-bold select-none ${
              started ? "bg-matrix-green text-dark-navy" : "bg-surface text-dim-gray"
            }`}
          >
            <span>[ki3mi] 0:bash*</span>
            <span>
              {started ? `${done}/${COMMANDS.length} ${done === COMMANDS.length ? "done" : "exec"}` : "off"}
            </span>
          </div>
        </div>
      </div>
      <pre
        aria-hidden
        className="hidden lg:block mt-3 text-center text-[10px] leading-[8px] text-matrix-green/40 select-none"
      >
        {"▓▓▓▓▓▓▓▓\n▓▓▓▓▓▓▓▓\n▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒"}
      </pre>
    </div>
  );
}
