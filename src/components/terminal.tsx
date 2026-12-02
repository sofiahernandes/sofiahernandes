'use client';

import type React from 'react';
import { useState, useRef, useEffect } from 'react';
import { usePortfolioContent } from '@/components/portfolio-content-context';

export default function Terminal({
  onOpenFolder,
}: {
  onOpenFolder?: (title: string, id: string) => void;
}) {
  const { desktop } = usePortfolioContent();
  const { terminal, folderLabels, dockApps } = desktop;
  const prompt = terminal.prompt;

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory([
      'Last login: ' + new Date().toLocaleString(),
      terminal.welcomeMessage,
      '',
    ]);
  }, [terminal.welcomeMessage]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim()) {
      executeCommand(input);
      setCommandHistory((prev) => [...prev, input]);
      setHistoryIndex(-1);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      navigateHistory(-1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      navigateHistory(1);
    }
  };

  const navigateHistory = (direction: number) => {
    if (commandHistory.length === 0) return;

    const newIndex = historyIndex + direction;

    if (newIndex >= commandHistory.length) {
      setHistoryIndex(-1);
      setInput('');
    } else if (newIndex >= 0) {
      setHistoryIndex(newIndex);
      setInput(commandHistory[commandHistory.length - 1 - newIndex]);
    }
  };

  const executeCommand = (cmd: string) => {
    const command = cmd.trim().toLowerCase();
    const args = command.split(' ');
    const mainCommand = args[0];

    setHistory((prev) => [...prev, `${prompt} ${cmd}`, '']);

    switch (mainCommand) {
      case 'help':
        setHistory((prev) => [
          ...prev,
          terminal.helpHeader,
          ...terminal.helpLines,
          '',
        ]);
        break;

      case 'clear':
        setHistory(['']);
        break;

      case 'ls':
        setHistory((prev) => [
          ...prev,
          folderLabels.projects,
          folderLabels.about,
          folderLabels.resume,
          folderLabels.contact,
          ...dockApps.map((app) => app.name),
          '',
        ]);
        break;

      case 'projects':
        onOpenFolder?.(folderLabels.projects, 'folder-1');
        setHistory((prev) => [
          ...prev,
          `Opening ${folderLabels.projects}...`,
          '',
        ]);
        break;

      case 'resume':
        onOpenFolder?.(folderLabels.resume, 'folder-3');
        setHistory((prev) => [
          ...prev,
          `Opening ${folderLabels.resume}...`,
          '',
        ]);
        break;

      case 'about':
        onOpenFolder?.(folderLabels.about, 'folder-2');
        setHistory((prev) => [
          ...prev,
          `Opening ${folderLabels.about}...`,
          '',
        ]);
        break;

      case 'contact':
        onOpenFolder?.(folderLabels.contact, 'folder-4');
        setHistory((prev) => [
          ...prev,
          `Opening ${folderLabels.contact}...`,
          '',
        ]);
        break;

      default:
        setHistory((prev) => [
          ...prev,
          `Command not found: ${mainCommand}`,
          terminal.notFoundHint,
          '',
        ]);
    }
  };

  const focusInput = () => {
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={terminalRef}
      className="h-full bg-black text-white p-2 font-mono text-sm overflow-auto"
      onClick={focusInput}
      onPointerDown={focusInput}
    >
      {history.map((line, index) => (
        <div key={index} className="terminal-line">
          {line.startsWith(prompt) ? (
            <>
              <span className="text-gray-300">{prompt}</span>
              {line.slice(prompt.length)}
            </>
          ) : (
            line
          )}
        </div>
      ))}

      <div className="flex">
        <span className="mr-2 text-gray-300">{prompt}</span>
        <input
          ref={inputRef}
          type="text"
          inputMode="text"
          enterKeyHint="done"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 bg-transparent text-base text-white outline-none sm:text-sm"
          autoFocus
        />
      </div>
    </div>
  );
}
