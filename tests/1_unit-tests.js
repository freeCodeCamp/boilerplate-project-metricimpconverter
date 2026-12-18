const chai = require('chai');
const assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

const convertHandler = new ConvertHandler();

suite('Unit Tests', function () {
  test('reads a whole number input', () => {
    assert.equal(convertHandler.getNum('32L'), 32);
  });
  test('reads a decimal number input', () => {
    assert.equal(convertHandler.getNum('3.2L'), 3.2);
  });
  test('reads a fractional input', () => {
    assert.equal(convertHandler.getNum('1/2L'), 0.5);
  });
  test('reads a fractional input with a decimal', () => {
    assert.approximately(convertHandler.getNum('5.4/3L'), 1.8, 0.0001);
  });
  test('returns an error on a double-fraction', () => {
    assert.equal(convertHandler.getNum('3/2/3L'), 'invalid number');
  });
  test('defaults to 1 when no numerical input is provided', () => {
    assert.equal(convertHandler.getNum('kg'), 1);
  });
  test('reads each valid input unit', () => {
    const input = ['gal', 'l', 'mi', 'km', 'lbs', 'kg', 'GAL', 'L', 'MI', 'KM', 'LBS', 'KG'];
    const expected = ['gal', 'L', 'mi', 'km', 'lbs', 'kg', 'gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    input.forEach((u, i) => assert.equal(convertHandler.getUnit('5' + u), expected[i]));
  });
  test('returns an error for an invalid input unit', () => {
    assert.equal(convertHandler.getUnit('32g'), 'invalid unit');
  });
  test('returns the correct return unit for each valid input unit', () => {
    const input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    const expected = ['L', 'gal', 'km', 'mi', 'kg', 'lbs'];
    input.forEach((u, i) => assert.equal(convertHandler.getReturnUnit(u), expected[i]));
  });
  test('returns the spelled-out string unit for each valid input unit', () => {
    const input = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
    const expected = ['gallons', 'liters', 'miles', 'kilometers', 'pounds', 'kilograms'];
    input.forEach((u, i) => assert.equal(convertHandler.spellOutUnit(u), expected[i]));
  });
  test('converts gal to L', () => {
    assert.approximately(convertHandler.convert(5, 'gal'), 18.92705, 0.1);
  });
  test('converts L to gal', () => {
    assert.approximately(convertHandler.convert(5, 'L'), 1.32086, 0.1);
  });
  test('converts mi to km', () => {
    assert.approximately(convertHandler.convert(5, 'mi'), 8.0467, 0.1);
  });
  test('converts km to mi', () => {
    assert.approximately(convertHandler.convert(5, 'km'), 3.10686, 0.1);
  });
  test('converts lbs to kg', () => {
    assert.approximately(convertHandler.convert(5, 'lbs'), 2.26796, 0.1);
  });
  test('converts kg to lbs', () => {
    assert.approximately(convertHandler.convert(5, 'kg'), 11.02312, 0.1);
  });
});
