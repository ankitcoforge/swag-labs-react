import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

// JIRA tickets use data-test as the test ID attribute
configure({ testIdAttribute: 'data-test' });
