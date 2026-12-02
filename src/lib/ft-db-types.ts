export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      active_timers: {
        Row: {
          description: string | null
          id: string
          project_id: string
          started_at: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          project_id: string
          started_at?: string
          task_id: string
          user_id?: string
        }
        Update: {
          description?: string | null
          id?: string
          project_id?: string
          started_at?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "active_timers_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "active_timers_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_positions: {
        Row: {
          billing_type: string
          client_id: string | null
          created_at: string | null
          fixed_amount: number | null
          hours: number | null
          id: string
          is_manual: boolean
          is_paid: boolean
          manual_name: string | null
          month: string
          notes: string | null
          project_id: string | null
          rate: number | null
          task_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          billing_type: string
          client_id?: string | null
          created_at?: string | null
          fixed_amount?: number | null
          hours?: number | null
          id?: string
          is_manual?: boolean
          is_paid?: boolean
          manual_name?: string | null
          month: string
          notes?: string | null
          project_id?: string | null
          rate?: number | null
          task_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Update: {
          billing_type?: string
          client_id?: string | null
          created_at?: string | null
          fixed_amount?: number | null
          hours?: number | null
          id?: string
          is_manual?: boolean
          is_paid?: boolean
          manual_name?: string | null
          month?: string
          notes?: string | null
          project_id?: string | null
          rate?: number | null
          task_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_positions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_positions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_positions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_transfers: {
        Row: {
          amount_transferred: number
          created_at: string | null
          description: string | null
          hours_transferred: number | null
          id: string
          is_settled: boolean
          source_month: string
          source_position_id: string
          target_month: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_transferred: number
          created_at?: string | null
          description?: string | null
          hours_transferred?: number | null
          id?: string
          is_settled?: boolean
          source_month: string
          source_position_id: string
          target_month: string
          user_id?: string
        }
        Update: {
          amount_transferred?: number
          created_at?: string | null
          description?: string | null
          hours_transferred?: number | null
          id?: string
          is_settled?: boolean
          source_month?: string
          source_position_id?: string
          target_month?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "billing_transfers_source_position_id_fkey"
            columns: ["source_position_id"]
            isOneToOne: false
            referencedRelation: "billing_positions"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          archived: boolean
          created_at: string | null
          email: string | null
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          created_at?: string | null
          email?: string | null
          id?: string
          name: string
          user_id?: string
        }
        Update: {
          archived?: boolean
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      fixed_amount_history: {
        Row: {
          amount: number
          created_at: string | null
          delta: number
          id: string
          previous_amount: number | null
          recognized_date: string | null
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          delta: number
          id?: string
          previous_amount?: number | null
          recognized_date?: string | null
          task_id: string
          user_id?: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          delta?: number
          id?: string
          previous_amount?: number | null
          recognized_date?: string | null
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fixed_amount_history_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_finances: {
        Row: {
          created_at: string | null
          custom_revenue: number | null
          id: string
          income_tax: number | null
          is_custom_revenue: boolean
          month: string
          other_costs: number | null
          own_salary: number | null
          total_costs: number | null
          updated_at: string | null
          user_id: string
          vat: number | null
          zus: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          custom_revenue?: number | null
          id?: string
          income_tax?: number | null
          is_custom_revenue?: boolean
          month: string
          other_costs?: number | null
          own_salary?: number | null
          total_costs?: number | null
          updated_at?: string | null
          user_id?: string
          vat?: number | null
          zus?: number | null
        }
        Update: {
          created_at?: string | null
          custom_revenue?: number | null
          id?: string
          income_tax?: number | null
          is_custom_revenue?: boolean
          month?: string
          other_costs?: number | null
          own_salary?: number | null
          total_costs?: number | null
          updated_at?: string | null
          user_id?: string
          vat?: number | null
          zus?: number | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          archived: boolean
          billing_type: string
          client_id: string
          color: string
          created_at: string | null
          description: string | null
          end_date: string | null
          estimated_hours: number | null
          fixed_amount: number | null
          hourly_rate: number | null
          id: string
          name: string
          notes: string | null
          start_date: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          billing_type?: string
          client_id: string
          color?: string
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          estimated_hours?: number | null
          fixed_amount?: number | null
          hourly_rate?: number | null
          id?: string
          name: string
          notes?: string | null
          start_date?: string | null
          user_id?: string
        }
        Update: {
          archived?: boolean
          billing_type?: string
          client_id?: string
          color?: string
          created_at?: string | null
          description?: string | null
          end_date?: string | null
          estimated_hours?: number | null
          fixed_amount?: number | null
          hourly_rate?: number | null
          id?: string
          name?: string
          notes?: string | null
          start_date?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      report_configs: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          name: string
          user_id?: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      task_time_blocks: {
        Row: {
          block_end: string
          block_start: string
          created_at: string | null
          id: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          block_end: string
          block_start: string
          created_at?: string | null
          id?: string
          task_id: string
          user_id?: string
        }
        Update: {
          block_end?: string
          block_start?: string
          created_at?: string | null
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_time_blocks_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          archived: boolean
          billing_type: string
          brief_analysis: Json | null
          brief_complete: boolean
          brief_input: string | null
          completed_at: string | null
          created_at: string | null
          deadline: string | null
          description: string | null
          estimated_hours: number | null
          fixed_amount: number | null
          hourly_rate: number | null
          id: string
          name: string
          planned_end: string | null
          planned_start: string | null
          project_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          billing_type?: string
          brief_analysis?: Json | null
          brief_complete?: boolean
          brief_input?: string | null
          completed_at?: string | null
          created_at?: string | null
          deadline?: string | null
          description?: string | null
          estimated_hours?: number | null
          fixed_amount?: number | null
          hourly_rate?: number | null
          id?: string
          name: string
          planned_end?: string | null
          planned_start?: string | null
          project_id: string
          status?: string
          user_id?: string
        }
        Update: {
          archived?: boolean
          billing_type?: string
          brief_analysis?: Json | null
          brief_complete?: boolean
          brief_input?: string | null
          completed_at?: string | null
          created_at?: string | null
          deadline?: string | null
          description?: string | null
          estimated_hours?: number | null
          fixed_amount?: number | null
          hourly_rate?: number | null
          id?: string
          name?: string
          planned_end?: string | null
          planned_start?: string | null
          project_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      time_entries: {
        Row: {
          block_id: string | null
          created_at: string | null
          description: string | null
          duration_seconds: number
          ended_at: string
          id: string
          project_id: string
          started_at: string
          task_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          block_id?: string | null
          created_at?: string | null
          description?: string | null
          duration_seconds: number
          ended_at: string
          id?: string
          project_id: string
          started_at: string
          task_id: string
          updated_at?: string | null
          user_id?: string
        }
        Update: {
          block_id?: string | null
          created_at?: string | null
          description?: string | null
          duration_seconds?: number
          ended_at?: string
          id?: string
          project_id?: string
          started_at?: string
          task_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_block_id_fkey"
            columns: ["block_id"]
            isOneToOne: false
            referencedRelation: "task_time_blocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      user_settings: {
        Row: {
          calendar_secret: string
          clear_planned_on_at_client: boolean
          contractor_address: string | null
          contractor_email: string | null
          contractor_name: string | null
          contractor_nip: string | null
          created_at: string | null
          currency: string
          default_hourly_rate: number
          id: string
          locale: string
          own_salary: number
          report_show_descriptions: boolean
          report_show_times: boolean
          tax_rate: number
          timezone: string
          updated_at: string | null
          user_id: string
          weekly_goal: number
          work_end_hour: number
          work_start_hour: number
          zus_monthly: number
        }
        ComputedFields: never
        Insert: {
          calendar_secret?: string
          clear_planned_on_at_client?: boolean
          contractor_address?: string | null
          contractor_email?: string | null
          contractor_name?: string | null
          contractor_nip?: string | null
          created_at?: string | null
          currency?: string
          default_hourly_rate?: number
          id?: string
          locale?: string
          own_salary?: number
          report_show_descriptions?: boolean
          report_show_times?: boolean
          tax_rate?: number
          timezone?: string
          updated_at?: string | null
          user_id: string
          weekly_goal?: number
          work_end_hour?: number
          work_start_hour?: number
          zus_monthly?: number
        }
        Update: {
          calendar_secret?: string
          clear_planned_on_at_client?: boolean
          contractor_address?: string | null
          contractor_email?: string | null
          contractor_name?: string | null
          contractor_nip?: string | null
          created_at?: string | null
          currency?: string
          default_hourly_rate?: number
          id?: string
          locale?: string
          own_salary?: number
          report_show_descriptions?: boolean
          report_show_times?: boolean
          tax_rate?: number
          timezone?: string
          updated_at?: string | null
          user_id?: string
          weekly_goal?: number
          work_end_hour?: number
          work_start_hour?: number
          zus_monthly?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      start_timer: {
        Args: { _task_id: string }
        Returns: {
          description: string | null
          id: string
          project_id: string
          started_at: string
          task_id: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "active_timers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      stop_timer: { Args: { _description?: string }; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
