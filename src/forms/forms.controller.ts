import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import * as formConfigTypes from './form-config.types';
import { FormsService } from './forms.service';

@Controller('forms')
export class FormsController {
  constructor(private readonly formsService: FormsService) {}

  @Get()
  getForms(): formConfigTypes.FormConfig[] {
    return this.formsService.getAllForms();
  }

  @Get('user-registration')
  getUserRegistrationForm(): formConfigTypes.FormConfig {
    return this.getRequiredForm(
      this.formsService.getUserRegistrationForm(),
      'user-registration',
    );
  }

  @Get('feedback')
  getFeedbackForm(): formConfigTypes.FormConfig {
    return this.getRequiredForm(
      this.formsService.getFeedbackForm(),
      'feedback-form',
    );
  }

  @Get('order-request')
  getOrderRequestForm(): formConfigTypes.FormConfig {
    return this.getRequiredForm(
      this.formsService.getOrderRequestForm(),
      'order-request',
    );
  }

  @Get('profile-preferences')
  getProfilePreferencesForm(): formConfigTypes.FormConfig {
    return this.getRequiredForm(
      this.formsService.getProfilePreferencesForm(),
      'profile-preferences',
    );
  }

  @Get(':formId')
  getFormById(@Param('formId') formId: string): formConfigTypes.FormConfig {
    return this.getRequiredForm(this.formsService.getFormById(formId), formId);
  }

  private getRequiredForm(
    form: formConfigTypes.FormConfig | undefined,
    formId: string,
  ): formConfigTypes.FormConfig {
    if (!form) {
      throw new NotFoundException(`Form with id "${formId}" not found`);
    }

    return form;
  }
}
