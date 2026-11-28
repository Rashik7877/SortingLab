import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { CODE_IMPLEMENTATIONS } from '../assets/js/code-implementations.js';

console.log('=== VERIFYING REFERENCE IMPLEMENTATIONS ACROSS LANGUAGES ===');

// 1. Verify JavaScript
for (const [algoId, impls] of Object.entries(CODE_IMPLEMENTATIONS)) {
  const jsClean = impls.javascript.replace(/^export\s+/gm, '');
  const fnName = algoId === 'tim' ? 'timSort' : algoId === 'cocktail' ? 'cocktailSort' : `${algoId}Sort`;
  const fn = new Function(`${jsClean}; return ${fnName};`)();
  const testArr = [65, 12, 89, 3, 44, 21, 5, 99, 1];
  const sorted = fn([...testArr]);
  const expected = [...testArr].sort((a, b) => a - b);
  if (JSON.stringify(sorted) !== JSON.stringify(expected)) {
    throw new Error(`JS implementation failed for ${algoId}`);
  }
}
console.log('✓ All 12 JavaScript implementations verified.');

// 2. Verify Python
let pyScript = `test_arr = [65, 12, 89, 3, 44, 21, 5, 99, 1]\nexpected = sorted(test_arr)\n\n`;
for (const [algoId, impls] of Object.entries(CODE_IMPLEMENTATIONS)) {
  const fnName = algoId === 'tim' ? 'tim_sort' : algoId === 'cocktail' ? 'cocktail_sort' : `${algoId}_sort`;
  pyScript += `${impls.python}\n`;
  pyScript += `res = ${fnName}(test_arr.copy())\n`;
  pyScript += `assert res == expected, f"Failed ${algoId}: {res}"\n`;
}
pyScript += `print("Python: All 12 algorithms passed successfully.")\n`;
const pyPath = path.resolve('tests/temp-test-py.py');
fs.writeFileSync(pyPath, pyScript, 'utf8');
try {
  const pyOut = execSync(`python "${pyPath}"`, { encoding: 'utf8' });
  console.log(`✓ ${pyOut.trim()}`);
} finally {
  if (fs.existsSync(pyPath)) fs.unlinkSync(pyPath);
}

// 3. Verify C with GCC
let cProgram = `#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n#include <string.h>\n\n`;
// Append all C functions
for (const [algoId, impls] of Object.entries(CODE_IMPLEMENTATIONS)) {
  cProgram += `// --- ${algoId} ---\n${impls.c}\n\n`;
}
cProgram += `
int main() {
    int orig[] = {65, 12, 89, 3, 44, 21, 5, 99, 1};
    int n = 9;
    int expected[] = {1, 3, 5, 12, 21, 44, 65, 89, 99};

    #define TEST_ALGO(name, call) { \\
        int a[9]; \\
        memcpy(a, orig, sizeof(orig)); \\
        call; \\
        for (int i = 0; i < n; i++) { \\
            if (a[i] != expected[i]) { \\
                printf("FAIL C: %s\\n", name); \\
                return 1; \\
            } \\
        } \\
        printf("PASS C: %s\\n", name); \\
    }

    TEST_ALGO("bubble", bubbleSort(a, n));
    TEST_ALGO("selection", selectionSort(a, n));
    TEST_ALGO("insertion", insertionSort(a, n));
    TEST_ALGO("merge", mergeSort(a, 0, n - 1));
    TEST_ALGO("quick", quickSort(a, 0, n - 1));
    TEST_ALGO("heap", heapSort(a, n));
    TEST_ALGO("shell", shellSort(a, n));
    TEST_ALGO("counting", countingSort(a, n));
    TEST_ALGO("radix", radixSort(a, n));
    TEST_ALGO("bucket", bucketSort(a, n));
    TEST_ALGO("cocktail", cocktailSort(a, n));
    TEST_ALGO("tim", timSort(a, n));

    printf("ALL 12 C implementations PASSED!\\n");
    return 0;
}
`;
const cPath = path.resolve('tests/temp-test-c.c');
const cExe = path.resolve('tests/temp-test-c.exe');
fs.writeFileSync(cPath, cProgram, 'utf8');
try {
  execSync(`gcc -O2 "${cPath}" -o "${cExe}"`, { encoding: 'utf8' });
  const cOut = execSync(`"${cExe}"`, { encoding: 'utf8' });
  console.log(`✓ ${cOut.trim()}`);
} finally {
  if (fs.existsSync(cPath)) fs.unlinkSync(cPath);
  if (fs.existsSync(cExe)) fs.unlinkSync(cExe);
}

// 4. Verify C++ with G++
let cppProgram = `#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <utility>\n\n`;
for (const [algoId, impls] of Object.entries(CODE_IMPLEMENTATIONS)) {
  cppProgram += `// --- ${algoId} ---\n${impls.cpp}\n\n`;
}
cppProgram += `
int main() {
    std::vector<int> orig = {65, 12, 89, 3, 44, 21, 5, 99, 1};
    std::vector<int> expected = {1, 3, 5, 12, 21, 44, 65, 89, 99};

    #define TEST_CPP(name, call) { \\
        std::vector<int> a = orig; \\
        call; \\
        if (a != expected) { \\
            std::cerr << "FAIL CPP: " << name << std::endl; \\
            return 1; \\
        } \\
    }

    TEST_CPP("bubble", bubbleSort(a));
    TEST_CPP("selection", selectionSort(a));
    TEST_CPP("insertion", insertionSort(a));
    TEST_CPP("merge", mergeSort(a, 0, (int)a.size() - 1));
    TEST_CPP("quick", quickSort(a, 0, (int)a.size() - 1));
    TEST_CPP("heap", heapSort(a));
    TEST_CPP("shell", shellSort(a));
    TEST_CPP("counting", countingSort(a));
    TEST_CPP("radix", radixSort(a));
    TEST_CPP("bucket", bucketSort(a));
    TEST_CPP("cocktail", cocktailSort(a));
    TEST_CPP("tim", timSort(a));

    std::cout << "ALL 12 C++ implementations PASSED!" << std::endl;
    return 0;
}
`;
const cppPath = path.resolve('tests/temp-test-cpp.cpp');
const cppExe = path.resolve('tests/temp-test-cpp.exe');
fs.writeFileSync(cppPath, cppProgram, 'utf8');
try {
  execSync(`g++ -std=c++17 -O2 "${cppPath}" -o "${cppExe}"`, { encoding: 'utf8' });
  const cppOut = execSync(`"${cppExe}"`, { encoding: 'utf8' });
  console.log(`✓ ${cppOut.trim()}`);
} finally {
  if (fs.existsSync(cppPath)) fs.unlinkSync(cppPath);
  if (fs.existsSync(cppExe)) fs.unlinkSync(cppExe);
}

// 5. Verify Java
for (const [algoId, impls] of Object.entries(CODE_IMPLEMENTATIONS)) {
  const className = algoId === 'tim' ? 'TimSort' : algoId === 'cocktail' ? 'CocktailSort' : `${algoId.charAt(0).toUpperCase() + algoId.slice(1)}Sort`;
  const fnName = algoId === 'tim' ? 'timSort' : algoId === 'cocktail' ? 'cocktailSort' : `${algoId}Sort`;
  const isRange = ['merge', 'quick'].includes(algoId);
  const callExpr = isRange ? `${fnName}(arr, 0, arr.length - 1);` : `${fnName}(arr);`;

  // Inject main method into the class before the closing brace
  const lastBraceIdx = impls.java.lastIndexOf('}');
  const modifiedClass = impls.java.slice(0, lastBraceIdx) + `
    public static void main(String[] args) {
        int[] arr = {65, 12, 89, 3, 44, 21, 5, 99, 1};
        int[] expected = {1, 3, 5, 12, 21, 44, 65, 89, 99};
        ${callExpr}
        if (!java.util.Arrays.equals(arr, expected)) {
            System.err.println("FAIL Java: ${algoId} got: " + java.util.Arrays.toString(arr));
            System.exit(1);
        }
        System.out.println("PASS Java: ${algoId}");
    }
}
`;

  const srcFile = path.resolve(`tests/${className}.java`);
  const classFile = path.resolve(`tests/${className}.class`);
  fs.writeFileSync(srcFile, modifiedClass, 'utf8');
  try {
    execSync(`javac "${srcFile}"`, { encoding: 'utf8' });
    const out = execSync(`java -cp tests ${className}`, { encoding: 'utf8' });
    console.log(`✓ ${out.trim()}`);
  } finally {
    if (fs.existsSync(srcFile)) fs.unlinkSync(srcFile);
    if (fs.existsSync(classFile)) fs.unlinkSync(classFile);
  }
}

console.log('\n🎉 ALL 60 IMPLEMENTATIONS (12 ALGORITHMS × 5 LANGUAGES) FULLY VERIFIED!');
