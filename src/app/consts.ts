export const consts = {
  VAT_CODE_REGEX: "(LT)?\\d+",
  PHONE_REGEX: "\\+370\\d{6,8}",

  REQUIRED_VALID_ERROR: "Šis laukas yra privalomas.",
  MIN_MAX_VALID_ERROR: "Lauke gali būti nuo # iki # simbolių.",
  NUMBER_VALID_ERROR: "Lauke gali būti tik skaitmenys.",
  VAT_VALID_ERROR: "Laukas gali prasidėti LT ir turi būti sudarytas iš skaitmenų.",
  EMAIL_VALID_ERROR: "Netinkamas el. pašto adresas.",
  PHONE_VALID_ERROR: "Tel. numeris turi prasidėti nuo +370 kodo ir po jo turėti nuo 6 iki 8 skaitmenų.",

  SUBMIT_ERROR: "Serverio klaida įkeliant įrašą",
  SUBMIT_OK: "Įrašas pridėtas sėkmingai",
  LOAD_ERROR: "Klaida kraunant įrašus. Bandykite prisijungti",

  INVALID_PASSWORD_ERROR: "Neteisingas slaptažodis",
  GENERIC_AUTH_ERROR: "Serverio klaida prisijungiant"
};
