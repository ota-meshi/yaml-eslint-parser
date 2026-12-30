import assert from "node:assert";
import { parseYAML, getStaticYAMLValue } from "../../../src/index.ts";

describe("Anchors named like Object.prototype members", () => {
  for (const name of ["constructor", "toString", "valueOf", "hasOwnProperty"]) {
    it(`should resolve an anchor named ${name}`, () => {
      const ast = parseYAML(`- &${name} 1\n- *${name}`);

      assert.deepStrictEqual(getStaticYAMLValue(ast), [1, 1]);
    });
  }
});
