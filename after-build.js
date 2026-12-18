import fs from "fs";


fixCjsExport();
createPackageJsonFiles();


function fixCjsExport() {
	const cjsContent = fs.readFileSync("./dist/cjs/index.js", "utf8");

	// Make sure the CommonJS build can be imported without using .default: export the plugin itself
	// and attach the named exports to it. This has to run at the end of the module, after all named
	// exports have been assigned. tsc -b skips unchanged outputs, so the line may already be there.
	const exportLine = "module.exports = Object.assign(exports.default, exports);";
	if (cjsContent.includes(exportLine)) return;

	fs.writeFileSync("./dist/cjs/index.js", `${cjsContent.trimEnd()}\n${exportLine}\n`);
}

function createPackageJsonFiles() {
	// Create package.json for CommonJS
	const cjsPackageJson = {
		type: "commonjs"
	};
	fs.writeFileSync("./dist/cjs/package.json", JSON.stringify(cjsPackageJson, null, 2));

	// Create package.json for ES modules
	const mjsPackageJson = {
		type: "module"
	};
	fs.writeFileSync("./dist/esm/package.json", JSON.stringify(mjsPackageJson, null, 2));
}