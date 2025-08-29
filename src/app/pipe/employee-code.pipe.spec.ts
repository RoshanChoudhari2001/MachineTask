import { EmployeeCodePipe } from './employee-code.pipe';

describe('EmployeeCodePipe', () => {
  it('create an instance', () => {
    const pipe = new EmployeeCodePipe();
    expect(pipe).toBeTruthy();
  });
});
