const fs = require("fs");
const os = require("os");
const path = require("path");
const pokemon = require("pokemon");

const outputDirectory = path.join(os.homedir(), "Desktop", "포켓몬리스트");
const pokemonList = pokemon.all("ko").slice(0, 300);

fs.mkdirSync(outputDirectory, { recursive: true });

pokemonList.forEach((name, index) => {
  const fileName = `${String(index + 1).padStart(3, "0")}_${name}.txt`;
  fs.writeFileSync(
    path.join(outputDirectory, fileName),
    `${index + 1}번 포켓몬: ${name}\n`,
    "utf8",
  );
});

console.log(`바탕화면의 포켓몬리스트 폴더에 포켓몬 ${pokemonList.length}마리를 생성했습니다.`);
