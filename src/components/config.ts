// src/config.js
//const BASE_URL = "http://localhost:9001";
 const BASE_URL = "https://sriram-coaters-new.onrender.com";

const API_ENDPOINTS = {
  PRODUCTS: {
    ALL: `${BASE_URL}/products/all`,
    BYID: `${BASE_URL}/products`,
    UPDATE: `${BASE_URL}/products/update`,
    DELETE:  `${BASE_URL}/products/delete/`,
    ADD: `${BASE_URL}/products/add`,
  
  },
  EMP:{
     getAll: `${BASE_URL}/employees/getAll`,
     bookEmp: `${BASE_URL}/employees/book`,
  },
};

export default API_ENDPOINTS;
