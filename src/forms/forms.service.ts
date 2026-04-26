import { Injectable } from '@nestjs/common';
import { FormConfig } from './form-config.types';

@Injectable()
export class FormsService {
  private readonly forms: FormConfig[] = [
    {
      formId: 'user-registration',
      title: 'Регистрация пользователя',
      submitText: 'Отправить',
      fields: [
        {
          name: 'firstName',
          label: 'Имя',
          type: 'text',
          component: 'Input',
          placeholder: 'Введите имя',
          required: true,
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          component: 'Input',
          placeholder: 'example@mail.com',
          required: true,
          validation: {
            pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
            message: 'Введите корректный email',
          },
        },
        {
          name: 'password',
          label: 'Пароль',
          type: 'password',
          component: 'Input',
          required: true,
          validation: {
            minLength: 6,
            message: 'Минимум 6 символов',
          },
        },
        {
          name: 'age',
          label: 'Возраст',
          type: 'number',
          component: 'Input',
          min: 18,
          max: 100,
        },
        {
          name: 'gender',
          label: 'Пол',
          type: 'select',
          component: 'Select',
          options: [
            { label: 'Мужской', value: 'male' },
            { label: 'Женский', value: 'female' },
          ],
        },
        {
          name: 'subscribe',
          label: 'Подписаться на рассылку',
          type: 'checkbox',
          component: 'Checkbox',
        },
        {
          name: 'about',
          label: 'О себе',
          type: 'textarea',
          component: 'Textarea',
          rows: 4,
        },
      ],
    },
    {
      formId: 'feedback-form',
      title: 'Обратная связь',
      submitText: 'Отправить отзыв',
      fields: [
        {
          name: 'fullName',
          label: 'Ваше имя',
          type: 'text',
          component: 'Input',
          placeholder: 'Как к вам обращаться',
          required: true,
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          component: 'Input',
          placeholder: 'name@mail.com',
          required: true,
          validation: {
            pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
            message: 'Укажите валидный email',
          },
        },
        {
          name: 'topic',
          label: 'Тема',
          type: 'select',
          component: 'Select',
          required: true,
          options: [
            { label: 'Проблема', value: 'issue' },
            { label: 'Идея', value: 'idea' },
            { label: 'Благодарность', value: 'thanks' },
          ],
        },
        {
          name: 'message',
          label: 'Сообщение',
          type: 'textarea',
          component: 'Textarea',
          required: true,
          rows: 6,
          validation: {
            minLength: 20,
            message: 'Минимум 20 символов',
          },
        },
        {
          name: 'allowContact',
          label: 'Можно связаться со мной',
          type: 'checkbox',
          component: 'Checkbox',
        },
      ],
    },
    {
      formId: 'order-request',
      title: 'Заявка на заказ',
      submitText: 'Оформить заявку',
      fields: [
        {
          name: 'product',
          label: 'Товар',
          type: 'select',
          component: 'Select',
          required: true,
          options: [
            { label: 'Базовый пакет', value: 'basic' },
            { label: 'Стандартный пакет', value: 'standard' },
            { label: 'Премиум пакет', value: 'premium' },
          ],
        },
        {
          name: 'quantity',
          label: 'Количество',
          type: 'number',
          component: 'Input',
          required: true,
          min: 1,
          max: 50,
        },
        {
          name: 'deliveryDate',
          label: 'Желаемая дата доставки',
          type: 'date',
          component: 'Input',
          required: true,
        },
        {
          name: 'comment',
          label: 'Комментарий',
          type: 'textarea',
          component: 'Textarea',
          rows: 3,
        },
      ],
    },
  ];

  getAllForms(): FormConfig[] {
    return this.forms;
  }

  getFormById(formId: string): FormConfig | undefined {
    return this.forms.find((form) => form.formId === formId);
  }

  getUserRegistrationForm(): FormConfig | undefined {
    return this.getFormById('user-registration');
  }

  getFeedbackForm(): FormConfig | undefined {
    return this.getFormById('feedback-form');
  }

  getOrderRequestForm(): FormConfig | undefined {
    return this.getFormById('order-request');
  }
}
