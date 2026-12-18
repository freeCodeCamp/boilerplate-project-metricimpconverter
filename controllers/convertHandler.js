function ConvertHandler() {
  const UNITS = {
    gal: { ret: 'L',   name: 'gallons',    factor: 3.78541 },
    L:   { ret: 'gal', name: 'liters',     factor: 1 / 3.78541 },
    mi:  { ret: 'km',  name: 'miles',      factor: 1.60934 },
    km:  { ret: 'mi',  name: 'kilometers', factor: 1 / 1.60934 },
    lbs: { ret: 'kg',  name: 'pounds',     factor: 0.453592 },
    kg:  { ret: 'lbs', name: 'kilograms',  factor: 1 / 0.453592 }
  };

  // Everything before the first letter is the number part
  const numberPart = (input) => String(input).match(/^[^a-zA-Z]*/)[0];

  this.getNum = function (input) {
    const str = numberPart(input);
    if (str === '') return 1;

    const parts = str.split('/');
    if (parts.length > 2) return 'invalid number';

    const nums = parts.map((p) => (/^(\d+\.?\d*|\.\d+)$/.test(p) ? parseFloat(p) : NaN));
    if (nums.some(Number.isNaN)) return 'invalid number';

    if (nums.length === 2) {
      if (nums[1] === 0) return 'invalid number';
      return nums[0] / nums[1];
    }
    return nums[0];
  };

  this.getUnit = function (input) {
    const str = String(input).slice(numberPart(input).length).toLowerCase();
    if (str === 'l') return 'L';
    return ['gal', 'mi', 'km', 'lbs', 'kg'].includes(str) ? str : 'invalid unit';
  };

  this.getReturnUnit = function (initUnit) {
    return UNITS[initUnit] ? UNITS[initUnit].ret : undefined;
  };

  this.spellOutUnit = function (unit) {
    return UNITS[unit] ? UNITS[unit].name : undefined;
  };

  this.convert = function (initNum, initUnit) {
    if (!UNITS[initUnit]) return undefined;
    return parseFloat((initNum * UNITS[initUnit].factor).toFixed(5));
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
}

module.exports = ConvertHandler;
