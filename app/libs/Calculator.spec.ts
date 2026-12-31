import {Calculator} from './Calculator';

describe('Test suite for Calculator.ts', () => {
  let calculator;
  beforeAll(() => {
    let inputResult = document.createElement("input");
    inputResult.type = "text";
    inputResult.id = 'dashboard'
    inputResult.className = "app-result";

    calculator = new Calculator()
    calculator.dashboard = inputResult;
  });

  beforeEach(() => {
    calculator.clr();
    localStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('printDigit should to be defined', () => {
    expect(calculator.printDigit).toBeDefined();
  });

  it('printDigit should add new value', () => {
    calculator.printDigit('5');
    calculator.printDigit('5');
    expect(calculator.dashboard.value).toBe('55');
  });

  it('printDigit should to be call in calculator.paste', () => {
    const onSpy = jest.spyOn(calculator, 'printDigit');
    calculator.paste()
    expect(onSpy).toHaveBeenCalled();
  });

  it('printAction should to be defined', () => {
    expect(calculator.printAction).toBeDefined();
  });

  describe('when user presses an action button', () => {
    it('should add the action after a digit', () => {
      calculator.printDigit('7');
      calculator.printAction('+');
      expect(calculator.dashboard.value).toBe('7+');
    });

    it('should ignore the action if dashboard is empty', () => {
      calculator.printAction('*');
      expect(calculator.dashboard.value).toBe('');
    });

    it('should ignore the second action in a row', () => {
      calculator.printDigit('7');
      calculator.printAction('+');
      calculator.printAction('-');
      expect(calculator.dashboard.value).toBe('7+');
    });

    it('should add and remove minus with +/- button', () => {
      calculator.printDigit('8');
      calculator.printAction('+/-');
      expect(calculator.dashboard.value).toBe('-8');
      calculator.printAction('+/-');
      expect(calculator.dashboard.value).toBe('8');
    });
  });

  describe('when user presses = or AC', () => {
    it('should solve the expression', () => {
      calculator.printDigit('2+3*4');
      calculator.solve();
      expect(calculator.dashboard.value).toBe('14');
    });

    it('should clear the dashboard', () => {
      calculator.printDigit('123');
      calculator.clr();
      expect(calculator.dashboard.value).toBe('');
    });
  });

  describe('when user saves and pastes the result', () => {
    it('should save the value to localStorage', () => {
      const onSpy = jest.spyOn(Storage.prototype, 'setItem');
      calculator.printDigit('42');
      calculator.save();
      expect(onSpy).toHaveBeenCalledWith('result', '42');
    });

    it('should paste the saved value', () => {
      localStorage.setItem('result', '42');
      calculator.paste();
      expect(calculator.dashboard.value).toBe('42');
    });
  });

  describe('when user changes the theme', () => {
    it('should set theme to body and localStorage', () => {
      calculator.setTheme('theme-second');
      expect(document.body.className).toBe('theme-second');
      expect(localStorage.getItem('theme')).toBe('theme-second');
    });

    it('should toggle the theme after 500 ms', () => {
      jest.useFakeTimers();
      calculator.setTheme('theme-one');
      const onSpy = jest.spyOn(calculator, 'setTheme');

      calculator.toggleTheme();
      expect(onSpy).not.toHaveBeenCalled();
      jest.advanceTimersByTime(500);
      expect(onSpy).toHaveBeenCalledWith('theme-second');

      calculator.toggleTheme();
      jest.advanceTimersByTime(500);
      expect(onSpy).toHaveBeenLastCalledWith('theme-one');
    });
  });

});
