import * as XLSX from "xlsx";

export function parseExcel(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheet = workbook.SheetNames[0];
        const json = XLSX.utils.sheet_to_json(workbook.Sheets[sheet]);

        const recipes = json.map((row) => ({
          recipe_name: row["Recipe Name"] || row["Product"] || row["Name"] || row["recipe_name"],
          ingredients: (row["Ingredients"] || "")
            .split(/[,;]+/)
            .map((i) => i.trim())
            .filter(Boolean),
        }));

        resolve(recipes);
      } catch {
        reject("Invalid or malformed Excel file.");
      }
    };

    reader.onerror = () => reject("Unable to read Excel file.");
    reader.readAsArrayBuffer(file);
  });
}
