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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      alerts: {
        Row: {
          created_at: string
          id: string
          item_id: string | null
          item_patrimonio: string | null
          item_tipo: string | null
          mensagem: string
          nivel: string
          resolvido_em: string | null
          resolvido_por: string | null
          secao: string | null
          status: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id?: string | null
          item_patrimonio?: string | null
          item_tipo?: string | null
          mensagem: string
          nivel?: string
          resolvido_em?: string | null
          resolvido_por?: string | null
          secao?: string | null
          status?: string
          tipo: string
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string | null
          item_patrimonio?: string | null
          item_tipo?: string | null
          mensagem?: string
          nivel?: string
          resolvido_em?: string | null
          resolvido_por?: string | null
          secao?: string | null
          status?: string
          tipo?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          created_at: string
          details: NonNullable<Json>
          entity_id: string | null
          entity_label: string | null
          entity_type: string
          event_type: string
          id: string
          new_value: string | null
          old_value: string | null
          section_name: string | null
          severity: string
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_label?: string | null
          entity_type: string
          event_type?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          section_name?: string | null
          severity?: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_label?: string | null
          entity_type?: string
          event_type?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          section_name?: string | null
          severity?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      computer_priorities: {
        Row: {
          created_at: string
          data_encerramento: string | null
          data_solicitacao: string | null
          id: string
          motivo: string | null
          observacoes: string | null
          ordem: number
          responsavel: string | null
          secao: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_encerramento?: string | null
          data_solicitacao?: string | null
          id?: string
          motivo?: string | null
          observacoes?: string | null
          ordem?: number
          responsavel?: string | null
          secao: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_encerramento?: string | null
          data_solicitacao?: string | null
          id?: string
          motivo?: string | null
          observacoes?: string | null
          ordem?: number
          responsavel?: string | null
          secao?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      inventory_items: {
        Row: {
          conferido_em: string
          created_at: string
          id: string
          item_id: string | null
          item_tipo: string | null
          patrimonio: string
          session_id: string
          status: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          conferido_em?: string
          created_at?: string
          id?: string
          item_id?: string | null
          item_tipo?: string | null
          patrimonio: string
          session_id: string
          status?: string
          usuario_id: string
        }
        Update: {
          conferido_em?: string
          created_at?: string
          id?: string
          item_id?: string | null
          item_tipo?: string | null
          patrimonio?: string
          session_id?: string
          status?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "inventory_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_sessions: {
        Row: {
          created_at: string
          data_fim: string | null
          data_inicio: string
          id: string
          secao_alvo: string | null
          status: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          id?: string
          secao_alvo?: string | null
          status?: string
          usuario_id: string
        }
        Update: {
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          id?: string
          secao_alvo?: string | null
          status?: string
          usuario_id?: string
        }
        Relationships: []
      }
      material_conference_items: {
        Row: {
          checked_at: string | null
          checked_by: string | null
          codigo_material: string | null
          conference_id: string
          created_at: string
          id: string
          material_id: string | null
          nome_material: string | null
          numero_ficha: string | null
          observation: string | null
          patrimonio: string | null
          quantidade: number
          responsavel: string | null
          section_id: string | null
          section_name: string | null
          situacao_material: string | null
          status: string
          updated_at: string
          valor_unitario: number | null
        }
        ComputedFields: never
        Insert: {
          checked_at?: string | null
          checked_by?: string | null
          codigo_material?: string | null
          conference_id: string
          created_at?: string
          id?: string
          material_id?: string | null
          nome_material?: string | null
          numero_ficha?: string | null
          observation?: string | null
          patrimonio?: string | null
          quantidade?: number
          responsavel?: string | null
          section_id?: string | null
          section_name?: string | null
          situacao_material?: string | null
          status?: string
          updated_at?: string
          valor_unitario?: number | null
        }
        Update: {
          checked_at?: string | null
          checked_by?: string | null
          codigo_material?: string | null
          conference_id?: string
          created_at?: string
          id?: string
          material_id?: string | null
          nome_material?: string | null
          numero_ficha?: string | null
          observation?: string | null
          patrimonio?: string | null
          quantidade?: number
          responsavel?: string | null
          section_id?: string | null
          section_name?: string | null
          situacao_material?: string | null
          status?: string
          updated_at?: string
          valor_unitario?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "material_conference_items_conference_id_fkey"
            columns: ["conference_id"]
            isOneToOne: false
            referencedRelation: "material_conferences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_conference_items_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["id"]
          },
        ]
      }
      material_conferences: {
        Row: {
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          final_report_url: string | null
          id: string
          notes: string | null
          reopened_at: string | null
          responsible_name: string | null
          responsible_user_id: string | null
          section_id: string | null
          section_name: string | null
          started_at: string
          status: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          final_report_url?: string | null
          id?: string
          notes?: string | null
          reopened_at?: string | null
          responsible_name?: string | null
          responsible_user_id?: string | null
          section_id?: string | null
          section_name?: string | null
          started_at?: string
          status?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          final_report_url?: string | null
          id?: string
          notes?: string | null
          reopened_at?: string | null
          responsible_name?: string | null
          responsible_user_id?: string | null
          section_id?: string | null
          section_name?: string | null
          started_at?: string
          status?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_conferences_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      materials: {
        Row: {
          codigo_material: string
          created_at: string
          data_aquisicao: string | null
          estado_conservacao: string | null
          id: string
          nome: string
          nota_fiscal: string | null
          numero_ficha: string
          observacoes: string | null
          patrimonio: string
          quantidade: number
          responsavel: string | null
          section_id: string | null
          section_name: string | null
          situacao: string | null
          unidade: string | null
          updated_at: string
          valor_unitario: number | null
        }
        ComputedFields: never
        Insert: {
          codigo_material: string
          created_at?: string
          data_aquisicao?: string | null
          estado_conservacao?: string | null
          id?: string
          nome: string
          nota_fiscal?: string | null
          numero_ficha: string
          observacoes?: string | null
          patrimonio: string
          quantidade?: number
          responsavel?: string | null
          section_id?: string | null
          section_name?: string | null
          situacao?: string | null
          unidade?: string | null
          updated_at?: string
          valor_unitario?: number | null
        }
        Update: {
          codigo_material?: string
          created_at?: string
          data_aquisicao?: string | null
          estado_conservacao?: string | null
          id?: string
          nome?: string
          nota_fiscal?: string | null
          numero_ficha?: string
          observacoes?: string | null
          patrimonio?: string
          quantidade?: number
          responsavel?: string | null
          section_id?: string | null
          section_name?: string | null
          situacao?: string | null
          unidade?: string | null
          updated_at?: string
          valor_unitario?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "materials_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      movements: {
        Row: {
          created_at: string
          data_hora: string
          id: string
          item_id: string
          item_tipo: string
          observacao: string | null
          responsavel_anterior: string | null
          responsavel_novo: string | null
          secao_destino: string | null
          secao_origem: string | null
          tipo_evento: string
          usuario_sistema: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_hora?: string
          id?: string
          item_id: string
          item_tipo: string
          observacao?: string | null
          responsavel_anterior?: string | null
          responsavel_novo?: string | null
          secao_destino?: string | null
          secao_origem?: string | null
          tipo_evento: string
          usuario_sistema?: string | null
        }
        Update: {
          created_at?: string
          data_hora?: string
          id?: string
          item_id?: string
          item_tipo?: string
          observacao?: string | null
          responsavel_anterior?: string | null
          responsavel_novo?: string | null
          secao_destino?: string | null
          secao_origem?: string | null
          tipo_evento?: string
          usuario_sistema?: string | null
        }
        Relationships: []
      }
      notebooks: {
        Row: {
          created_at: string
          data_entrada_manutencao: string | null
          data_saida_manutencao: string | null
          foto_url: string | null
          id: string
          militar: string
          modelo: string
          motivo_manutencao: string | null
          observacoes_manutencao: string | null
          patrimonio: string
          secao: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_entrada_manutencao?: string | null
          data_saida_manutencao?: string | null
          foto_url?: string | null
          id?: string
          militar: string
          modelo: string
          motivo_manutencao?: string | null
          observacoes_manutencao?: string | null
          patrimonio: string
          secao: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_entrada_manutencao?: string | null
          data_saida_manutencao?: string | null
          foto_url?: string | null
          id?: string
          militar?: string
          modelo?: string
          motivo_manutencao?: string | null
          observacoes_manutencao?: string | null
          patrimonio?: string
          secao?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      pm_alert_states: {
        Row: {
          alert_type: string
          created_at: string
          dismissed_at: string | null
          id: string
          maintenance_id: string
          read_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          dismissed_at?: string | null
          id?: string
          maintenance_id: string
          read_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          alert_type?: string
          created_at?: string
          dismissed_at?: string | null
          id?: string
          maintenance_id?: string
          read_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pm_alert_states_maintenance_id_fkey"
            columns: ["maintenance_id"]
            isOneToOne: false
            referencedRelation: "preventive_maintenances"
            referencedColumns: ["id"]
          },
        ]
      }
      preventive_maintenances: {
        Row: {
          assigned_name: string | null
          assigned_to: string | null
          cancelled_at: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          description: string | null
          equipment_label: string | null
          equipment_type: string
          generated_from_id: string | null
          id: string
          maintenance_type: string
          material_id: string | null
          next_due_date: string | null
          next_generated: boolean
          notebook_id: string | null
          notes: string | null
          priority: string
          recurrence_enabled: boolean
          recurrence_interval: number | null
          recurrence_unit: string | null
          result: string | null
          scheduled_date: string
          section_id: string | null
          section_name: string | null
          series_id: string | null
          started_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_name?: string | null
          assigned_to?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment_label?: string | null
          equipment_type?: string
          generated_from_id?: string | null
          id?: string
          maintenance_type: string
          material_id?: string | null
          next_due_date?: string | null
          next_generated?: boolean
          notebook_id?: string | null
          notes?: string | null
          priority?: string
          recurrence_enabled?: boolean
          recurrence_interval?: number | null
          recurrence_unit?: string | null
          result?: string | null
          scheduled_date: string
          section_id?: string | null
          section_name?: string | null
          series_id?: string | null
          started_at?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_name?: string | null
          assigned_to?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment_label?: string | null
          equipment_type?: string
          generated_from_id?: string | null
          id?: string
          maintenance_type?: string
          material_id?: string | null
          next_due_date?: string | null
          next_generated?: boolean
          notebook_id?: string | null
          notes?: string | null
          priority?: string
          recurrence_enabled?: boolean
          recurrence_interval?: number | null
          recurrence_unit?: string | null
          result?: string | null
          scheduled_date?: string
          section_id?: string | null
          section_name?: string | null
          series_id?: string | null
          started_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "preventive_maintenances_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "preventive_maintenances_notebook_id_fkey"
            columns: ["notebook_id"]
            isOneToOne: false
            referencedRelation: "notebooks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "preventive_maintenances_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          role: string
          section_id: string | null
          section_name: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          role?: string
          section_id?: string | null
          section_name?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          role?: string
          section_id?: string | null
          section_name?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      sections: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      ticket_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          id: string
          kind: string
          ticket_id: string
          uploaded_by: string | null
          visibility: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          kind?: string
          ticket_id: string
          uploaded_by?: string | null
          visibility?: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          id?: string
          kind?: string
          ticket_id?: string
          uploaded_by?: string | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_attachments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_history: {
        Row: {
          action: string
          created_at: string
          description: string | null
          id: string
          new_value: string | null
          old_value: string | null
          ticket_id: string
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          description?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          ticket_id: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          description?: string | null
          id?: string
          new_value?: string | null
          old_value?: string | null
          ticket_id?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_history_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_messages: {
        Row: {
          assigned_user_id_snapshot: string | null
          author_id: string | null
          author_name: string | null
          content: string
          created_at: string
          deleted_at: string | null
          id: string
          message_type: string
          queue_id_snapshot: string | null
          status_id_snapshot: string | null
          ticket_id: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          assigned_user_id_snapshot?: string | null
          author_id?: string | null
          author_name?: string | null
          content: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          message_type?: string
          queue_id_snapshot?: string | null
          status_id_snapshot?: string | null
          ticket_id: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          assigned_user_id_snapshot?: string | null
          author_id?: string | null
          author_name?: string | null
          content?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          message_type?: string
          queue_id_snapshot?: string | null
          status_id_snapshot?: string | null
          ticket_id?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_queues: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          display_order: number
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ticket_sla: {
        Row: {
          created_at: string
          id: string
          priority: string
          queue_id: string | null
          resolution_minutes: number
          response_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          priority: string
          queue_id?: string | null
          resolution_minutes?: number
          response_minutes?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          priority?: string
          queue_id?: string | null
          resolution_minutes?: number
          response_minutes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_sla_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "ticket_queues"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_statuses: {
        Row: {
          active: boolean
          color: string | null
          created_at: string
          display_order: number
          id: string
          is_closed: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          color?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_closed?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          color?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_closed?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      tickets: {
        Row: {
          assigned_user_id: string | null
          assigned_user_name: string | null
          category: string | null
          checklist: NonNullable<Json>
          client_section_id: string | null
          client_section_name: string
          closed_at: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          deleted_at: string | null
          description: string
          equipment_id: string | null
          equipment_patrimonio: string | null
          equipment_type: string | null
          first_response_at: string | null
          id: string
          plate_name: string | null
          priority: string
          public_summary: string | null
          public_token: string
          queue_id: string | null
          status_id: string | null
          subject: string
          ticket_number: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_user_id?: string | null
          assigned_user_name?: string | null
          category?: string | null
          checklist?: NonNullable<Json>
          client_section_id?: string | null
          client_section_name: string
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          deleted_at?: string | null
          description: string
          equipment_id?: string | null
          equipment_patrimonio?: string | null
          equipment_type?: string | null
          first_response_at?: string | null
          id?: string
          plate_name?: string | null
          priority?: string
          public_summary?: string | null
          public_token?: string
          queue_id?: string | null
          status_id?: string | null
          subject: string
          ticket_number: string
          updated_at?: string
        }
        Update: {
          assigned_user_id?: string | null
          assigned_user_name?: string | null
          category?: string | null
          checklist?: NonNullable<Json>
          client_section_id?: string | null
          client_section_name?: string
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          deleted_at?: string | null
          description?: string
          equipment_id?: string | null
          equipment_patrimonio?: string | null
          equipment_type?: string | null
          first_response_at?: string | null
          id?: string
          plate_name?: string | null
          priority?: string
          public_summary?: string | null
          public_token?: string
          queue_id?: string | null
          status_id?: string | null
          subject?: string
          ticket_number?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_client_section_id_fkey"
            columns: ["client_section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "ticket_queues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "ticket_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_ticket_update: {
        Args: {
          p_assigned_user_id?: string
          p_assigned_user_name?: string
          p_content: string
          p_message_type?: string
          p_priority?: string
          p_queue_id?: string
          p_status_id?: string
          p_ticket_id: string
          p_visibility?: string
        }
        Returns: Json
      }
      admin_set_user_access: {
        Args: {
          p_role: Database["public"]["Enums"]["app_role"]
          p_section_id: string
          p_section_name: string
          p_target_user_id: string
        }
        Returns: undefined
      }
      assign_ticket_self: { Args: { p_ticket_id: string }; Returns: Json }
      audit_write: {
        Args: {
          p_action: string
          p_details: Json
          p_entity_id: string
          p_entity_label: string
          p_entity_type: string
          p_event_type: string
          p_new_value: string
          p_old_value: string
          p_section_name: string
          p_severity: string
        }
        Returns: string
      }
      batch_update_priority_order: {
        Args: { ids: string[]; orders: number[] }
        Returns: undefined
      }
      can_access_inventory_session: {
        Args: { _session_id: string }
        Returns: boolean
      }
      can_access_material: { Args: { _material_id: string }; Returns: boolean }
      can_access_material_conference: {
        Args: { _conference_id: string }
        Returns: boolean
      }
      can_access_ticket: { Args: { _ticket_id: string }; Returns: boolean }
      complete_preventive_maintenance: {
        Args: { p_id: string; p_next_date?: string; p_result?: string }
        Returns: Json
      }
      get_user_section: { Args: { _user_id: string }; Returns: string }
      get_user_section_id: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      list_ticket_messages_public: {
        Args: { p_limit?: number; p_token: string }
        Returns: Json
      }
      log_audit_event: {
        Args: {
          p_action: string
          p_details?: Json
          p_entity_id?: string
          p_entity_label?: string
          p_entity_type: string
          p_event_type?: string
          p_new_value?: string
          p_old_value?: string
          p_severity?: string
        }
        Returns: string
      }
      lookup_patrimonio: { Args: { p_patrimonio: string }; Returns: Json }
      lookup_ticket_public: { Args: { p_token: string }; Returns: Json }
      pm_next_date: {
        Args: { p_date: string; p_quantity: number; p_unit: string }
        Returns: string
      }
      soft_delete_ticket: { Args: { p_ticket_id: string }; Returns: string }
      update_ticket_attachment_metadata: {
        Args: {
          p_attachment_id: string
          p_kind?: string
          p_visibility?: string
        }
        Returns: Json
      }
      update_ticket_checklist: {
        Args: { p_checklist: Json; p_ticket_id: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "operador" | "visualizador" | "chefe_secao"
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
    Enums: {
      app_role: ["admin", "operador", "visualizador", "chefe_secao"],
    },
  },
} as const
