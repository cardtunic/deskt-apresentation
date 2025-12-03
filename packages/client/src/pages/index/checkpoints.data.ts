export type File = {
  type: "file";
  name: string;
  content: string;
};

export type Directory = {
  type: "directory";
  name: string;
  children: File[];
};

export type Checkpoint = {
  description: string;
  fileSystem: (File | Directory)[];
};

const checkpoints = [
  {
    description: "Arquivo index.html criado com estrutura inicial",
    fileSystem: [
      {
        type: "file",
        name: "index.html",
        content: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>deskt</title>
</head>
<body>
  
</body>
</html>`,
      },
    ],
  },
] as Checkpoint[];

export default checkpoints;
