export interface EasiItem {
  id: number; // bigint

  enabled: boolean; // tinyint(1)
  type: string; // varchar(16)

  trait?: string | null; // varchar(64)
  stem?: string | null; // longtext
  question: string; // longtext

  p1?: number | null; // double
  p2?: number | null;
  p3?: number | null;
  p4?: number | null;

  optionLabel1?: string | null;
  optionValue1?: string | null;
  optionScore1?: number | null;

  optionLabel2?: string | null;
  optionValue2?: string | null;
  optionScore2?: number | null;

  optionLabel3?: string | null;
  optionValue3?: string | null;
  optionScore3?: number | null;

  optionLabel4?: string | null;
  optionValue4?: string | null;
  optionScore4?: number | null;

  optionLabel5?: string | null;
  optionValue5?: string | null;
  optionScore5?: number | null;

  optionLabel1_es?: string | null;

  extraSettings?: ExtraSettings | null; // json

  required: boolean; // tinyint(1)
  excludeFromScoring: boolean; // tinyint(1)
  skippable: boolean; // tinyint(1)

  scoreMapType?: string | null; // varchar(16)

  auditLabel?: string | null; // varchar(256)
  auditLabel_es?: string | null;
}

export interface ExtraSettings {
  max: number;
  inputType: string;
  placeholder: string;
}
