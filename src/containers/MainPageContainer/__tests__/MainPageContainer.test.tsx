import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { MainPageContainer } from '..';

it('renders without crashing', async () => {
  render(<MainPageContainer />);
});
