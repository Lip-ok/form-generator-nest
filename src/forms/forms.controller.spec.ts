import { Test, TestingModule } from '@nestjs/testing';
import { FormsController } from './forms.controller';
import { FormsService } from './forms.service';

describe('FormsController', () => {
  let controller: FormsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FormsController],
      providers: [FormsService],
    }).compile();

    controller = module.get<FormsController>(FormsController);
  });

  it('returns all forms', () => {
    const forms = controller.getForms();

    expect(forms.length).toBeGreaterThan(1);
    expect(forms[0]).toHaveProperty('formId');
    expect(forms[0]).toHaveProperty('fields');
  });

  it('returns user-registration form', () => {
    const form = controller.getUserRegistrationForm();

    expect(form.formId).toBe('user-registration');
    expect(form.fields.some((field) => field.name === 'email')).toBe(true);
  });

  it('returns form by id', () => {
    const form = controller.getFormById('feedback-form');

    expect(form.formId).toBe('feedback-form');
    expect(form.submitText).toBe('Отправить отзыв');
  });
});
