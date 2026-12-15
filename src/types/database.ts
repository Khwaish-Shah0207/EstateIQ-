export type LeadSource = "Website" | "Chat" | "CSV Import" | "Manual";
export type LeadStage = "New" | "Qualified" | "Visit" | "Booked";
export type ScoreTier = "Hot" | "Warm" | "Cold";
export type LanguagePref = "en" | "hinglish";
export type AppointmentStatus = "scheduled" | "completed" | "cancelled" | "rescheduled";
export type FollowUpType = "welcome" | "post_qualification" | "post_visit" | "reminder";
export type FollowUpChannel = "WhatsApp" | "Email" | "EstateIQ Chat" | "SMS";
export type FollowUpStatus = "pending" | "approved" | "opened" | "rejected" | "sent";
export type SenderType = "buyer" | "estateiq_agent";
export type GeneratedBy = "ai" | "human" | "system";
export type ControlMode = "ai" | "human";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: "admin" | "agent" | "demo";
  created_at: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  city: string;
  property_types: string[];
  min_price: number;
  max_price: number;
  price_display: string;
  available_units: number;
  total_units: number;
  description: string;
  highlights: string[];
  created_at: string;
}

export interface ScoreReason {
  factor: "Budget" | "Timeline" | "Location" | "Engagement";
  points: number;
  maxPoints: number;
  explanation: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  source: LeadSource;
  stage: LeadStage;
  preferred_project_id: string | null;
  preferred_location: string | null;
  property_type: string | null;
  budget_min: number | null;
  budget_max: number | null;
  budget_display: string | null;
  purchase_timeline: string | null;
  language_pref: LanguagePref;
  score: number;
  score_tier: ScoreTier;
  score_reasons: ScoreReason[];
  ai_summary: string | null;
  notes: string | null;
  assigned_to: string | null;
  normalized_phone?: string | null;
  is_demo?: boolean;
  first_response_at: string | null;
  last_contacted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  lead_id: string;
  channel: "web_chat" | "agent_chat";
  language: LanguagePref;
  status: "active" | "completed";
  control_mode?: ControlMode;
  taken_over_by?: string | null;
  taken_over_at?: string | null;
  last_buyer_read_at?: string | null;
  last_agent_read_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  conversation_id: string;
  lead_id: string;
  role: "user" | "assistant" | "system";
  sender_type?: SenderType;
  generated_by?: GeneratedBy;
  client_message_id?: string | null;
  content: string;
  extracted_data: Record<string, unknown> | null;
  created_at: string;
}

export interface Appointment {
  id: string;
  lead_id: string;
  project_id: string;
  scheduled_at: string;
  duration_minutes: number;
  status: AppointmentStatus;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  lead?: Pick<Lead, "id" | "name" | "phone" | "email" | "score" | "score_tier">;
  project?: Pick<Project, "id" | "name" | "location" | "city">;
}

export interface FollowUpDraft {
  id: string;
  lead_id: string;
  type: FollowUpType;
  channel: FollowUpChannel;
  subject: string | null;
  body: string;
  status: FollowUpStatus;
  created_by: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  opened_at?: string | null;
  sent_at: string | null;
  created_at: string;
  updated_at: string;
  lead?: Pick<Lead, "id" | "name" | "phone" | "email" | "score_tier" | "stage">;
}

export interface CallSummary {
  id: string;
  lead_id: string;
  transcript: string;
  summary: string;
  requirements: string | null;
  budget_mentioned: string | null;
  location_mentioned: string | null;
  timeline_mentioned: string | null;
  concerns: string[];
  key_points: string[];
  suggested_actions: string[];
  recommended_followup: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Activity {
  id: string;
  lead_id: string | null;
  type: string;
  title: string;
  description: string | null;
  metadata: Record<string, unknown>;
  actor_name: string;
  created_at: string;
  lead?: Pick<Lead, "id" | "name" | "score_tier">;
}

export interface ProjectMatch {
  project: Project;
  matchPercent: number;
  reasons: string[];
}
