const fs = require("fs");
const os = require("os");
const path = require("path");
const pokemon = require("pokemon");
const XLSX = require("xlsx");

const pokemonList = pokemon.all("ko");

for (let index = pokemonList.length - 1; index > 0; index -= 1) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [pokemonList[index], pokemonList[randomIndex]] = [
    pokemonList[randomIndex],
    pokemonList[index],
  ];
}

const randomPokemon = pokemonList.slice(0, 300);
const rows = randomPokemon.map((name, index) => ({
  번호: index + 1,
  포켓몬: name,
}));

const worksheet = XLSX.utils.json_to_sheet(rows);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, "포켓몬 리스트");

const outputDirectory = path.join(os.homedir(), "Desktop");
const outputFile = path.join(outputDirectory, "포켓몬_랜덤_300마리.xlsx");

fs.mkdirSync(outputDirectory, { recursive: true });
XLSX.writeFile(workbook, outputFile);

console.log(`${outputFile} 파일을 생성했습니다.`);
