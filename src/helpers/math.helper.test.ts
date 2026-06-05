import {describe, expect, test} from 'vitest';
import {add} from './math.helper';
import {subtract} from './math.helper';
import {multiply} from './math.helper';

describe('add', () => {
    test("Solo agregar números positivos", ()=> {
    // ! 1. Arrange
    const a = 111;
    const b = 12;
    // ! 2. Act
    const result = add(a, b);
    console.log({result});
    // ! 3. Assert
    expect(result).toBe(a + b);
});
    test("Solo agregar números negativos", ()=> {
    // ! 1. Arrange
    const a = -111;
    const b = -12;
    // ! 2. Act
    const result = add(a, b);
    console.log({result});
    // ! 3. Assert
    expect(result).toBe(a + b);
})
});

describe('subtract', () => {
    test("Solo agregar números positivos", ()=> {
    // ! 1. Arrange
    const a = 111;
    const b = 12;
    // ! 2. Act
    const result = subtract(a, b);
    console.log({result});
    // ! 3. Assert
    expect(result).toBe(a - b);
});
    test("Solo agregar números negativos", ()=> {
    // ! 1. Arrange
    const a = -111;
    const b = -12;
    // ! 2. Act
    const result = subtract(a, b);
    console.log({result});
    // ! 3. Assert
    expect(result).toBe(a - b);
})
});

describe('multiply', () => {
    test("Solo agregar números positivos", ()=> {
    // ! 1. Arrange
    const a = 12;
    const b = 12;
    // ! 2. Act
    const result = multiply(a, b);
    console.log({result});
    // ! 3. Assert
    expect(result).toBe(a * b);
});
    test("Solo agregar números negativos", ()=> {
    // ! 1. Arrange
    const a = -111;
    const b = -12;
    // ! 2. Act
    const result = multiply(a, b);
    console.log({result});
    // ! 3. Assert
    expect(result).toBe(a * b);
})
});
