import { Button } from "@client/components/ui/button";
import checkpoints, { type File } from "@client/pages/index/checkpoints.data";
import type { File as FileItem } from "buffer";
import { FileIcon, FlagIcon, FolderIcon } from "lucide-react";
import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

export default function IndexPage() {
  const [checkpointIdx, setCheckpointIdx] = React.useState(0);
  const [content, setContent] = React.useState("");

  const checkpoint = checkpoints[checkpointIdx]!;

  return (
    <main className="w-screen h-screen flex flex-col items-center justify-center">
      <div className="max-w-3xl flex flex-col gap-8">
        <header className="flex flex-col items-center gap-6">
          <h1 className="flex items-center text-4xl font-bold gap-4">
            <FlagIcon className="text-primary size-[1em]" />
            Checkpoint {checkpointIdx + 1}
          </h1>

          <p className="text-lg">{checkpoint.description}</p>
        </header>

        <div className="flex gap-4 w-full">
          <div className="flex flex-col gap-6">
            {checkpoint.fileSystem.map((entry) =>
              entry.type === "directory" ? (
                <Folder name={entry.name} children={entry.children} />
              ) : (
                <FileItem name={entry.name} />
              )
            )}
          </div>

          <SyntaxHighlighter language="html" style={atomOneDark}>
            {`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>deskt</title>
</head>
<body>
  
</body>
</html>`}
          </SyntaxHighlighter>
        </div>
      </div>
    </main>
  );
}

function Folder({ name, children }: { name: string; children: File[] }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-4">
        <FolderIcon />

        {name}
      </div>

      <div className="flex flex-col gap-2 pl-10">
        {children.map((file) => (
          <FileItem name={file.name} key={file.name} />
        ))}
      </div>
    </div>
  );
}

function FileItem({ name }: { name: string }) {
  return (
    <div className="flex flex-col gap-2">
      <Button variant="ghost" className="flex items-center gap-2">
        <FileIcon className="size-[1em]" />
        {name}
      </Button>
    </div>
  );
}
