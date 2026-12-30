export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      guilds: {
        Row: {
          id: string;
          name: string;
        };
        Insert: {
          id: string;
          name: string;
        };
        Update: {
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      characters: {
        Row: {
          id: string;
          guild_id: string;
          name: string;
          description: string;
          artifact: string;
          quest_title: string;
          quest_description: string;
          quest_conditions: string;
          image_path: string | null;
        };
        Insert: {
          id: string;
          guild_id: string;
          name: string;
          description: string;
          artifact: string;
          quest_title: string;
          quest_description: string;
          quest_conditions: string;
          image_path?: string | null;
        };
        Update: {
          id?: string;
          guild_id?: string;
          name?: string;
          description?: string;
          artifact?: string;
          quest_title?: string;
          quest_description?: string;
          quest_conditions?: string;
          image_path?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'characters_guild_id_fkey';
            columns: ['guild_id'];
            isOneToOne: false;
            referencedRelation: 'guilds';
            referencedColumns: ['id'];
          },
        ];
      };
      players: {
        Row: {
          id: string;
          name: string;
          character_id: string;
          session_token_hash: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          character_id: string;
          session_token_hash: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          character_id?: string;
          session_token_hash?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'players_character_id_fkey';
            columns: ['character_id'];
            isOneToOne: true;
            referencedRelation: 'characters';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      assign_character: {
        Args: {
          p_player_name: string;
          p_session_token_hash: string;
        };
        Returns: Json;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
