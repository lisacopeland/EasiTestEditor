export interface EasiTest {
  id: number; // bigint

  code: string; // varchar(8)
  title: string; // longtext
  title_es?: string | null;

  instructionsFile?: string | null; // varchar(64)
  instructionsTranscript?: string | null; // longtext

  itemsPerPage?: number | null; // smallint

  canGoBack: boolean; // tinyint(1)

  itemSelectionAlgo?: string | null; // varchar(32)
  scoringAlgo?: string | null; // varchar(32)
  stopAlgo?: string | null; // varchar(32)

  feedbackInfo?: string | null; // longtext

  orderIndex: number; // int
  autoNominate: boolean; // tinyint(1)
  autoInvitationEmail: boolean; // tinyint(1)
  allowManualInvitationEmail: boolean; // tinyint(1)

  invitationEmailBody?: string | null; // longtext
  invitationEmailSubject?: string | null; // varchar(128)

  invitationEmailBody_es?: string | null;
  invitationEmailSubject_es?: string | null;

  returnToPanel: boolean; // tinyint(1)

  hiddenScores?: string[] | null; // json

  summaryScores?: SummaryScore[] | null; // json

  completedEmail: boolean; // tinyint(1)
  completedEmailBody?: string | null; // longtext
  completedEmailSubject?: string | null; // varchar(128)

  completedEmailBody_es?: string | null;
  completedEmailSubject_es?: string | null;
}

export interface SummaryScore {
  name: string;
  color: string;
  label: string;
  order: number;
}
