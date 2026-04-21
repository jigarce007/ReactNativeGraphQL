import { gql } from '@apollo/client';

export const GET_COUNTRIES_BASIC = gql`
  query {
    countries {
      code
      name
      emoji
    }
  }
`;

export const GET_COUNTRIES_PHONE = gql`
  query {
    countries {
      code
      name
      phone
      emoji
    }
  }
`;

export const GET_COUNTRIES_FULL = gql`
  query {
    countries {
      code
      name
      capital
      currency
      phone
      emoji
    }
  }
`;
