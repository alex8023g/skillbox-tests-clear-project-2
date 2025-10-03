import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { CreateForm, IProps } from '../CreateForm';
import { TDough, TSize } from '../../../types/pizza';
import { getCurrentTime } from '../../../utils/getCurrentTime';
// import * as gct from '../../../utils/getCurrentTime';
import * as myModule from '../../../utils/sendAnalytics';

jest.mock('../../../utils/getCurrentTime', () => ({
  getCurrentTime: jest.fn(),
}));

const defaultProps: IProps = {
  name: '',
  size: 10 as TSize,
  dough: 'толстое' as TDough,
  ingredientsIds: [],
  disabled: true,
  handleNameChange: jest.fn(),
  handleSize: jest.fn(),
  handleDough: jest.fn(),
  handleIngredients: jest.fn(),
  onCreate: jest.fn((e) => e.preventDefault()),
};

const renderComponent = (props: any = {}) => {
  return render(<CreateForm {...defaultProps} {...props} />);
};

describe('CreateForm', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('Проверям, что кнопка недоступна при рендере с дефолтными значениями', async () => {
    const { getByTestId } = renderComponent();
    const button = getByTestId('CreateButton');
    expect(button).toBeDisabled();
  });

  it('Проверяем, что состояние кнопки меняется при смене disabled на false', async () => {
    const { getByTestId, rerender } = renderComponent();
    expect(getByTestId('CreateButton')).toBeDisabled();
    rerender(<CreateForm {...defaultProps} disabled={false} />);
    expect(getByTestId('CreateButton')).toBeEnabled();
  });

  it('Проверяем, что вызывается метод отправки формы при нажатии на кнопку', async () => {
    const { getByTestId } = renderComponent({ name: 'Супер пицца', disabled: false });
    fireEvent.click(getByTestId('CreateButton'));
    expect(defaultProps.onCreate).toHaveBeenCalled();
  });
});
