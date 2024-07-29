export interface UserSettingValues {
  _id?: string;
  titel: string;
  vorname: string;
  nachname: string;
  telefonnummer: string;
  website: string;
  berufsbezeichnung: string;
  praxistitel: string | null | undefined;
  praxisbezeichnung: string | null | undefined;
  logo: File[] | null | undefined | string;
  primärfarbe: string | null | undefined;
  strasse_und_hausnummer: string;
  plz: number;
  ort: string;
  land: string;
  zahlungsmethode: string;
  tfaEnabled?: boolean;
  email: string;
  password?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export interface PracticalDetailsProps {
  setLogoName: (value: string) => void;
  logoName: string;
}

export interface AddressDetailsProps {
  setZahlungsmethode: (value: string) => void;
  zahlungsmethode: string;
}
