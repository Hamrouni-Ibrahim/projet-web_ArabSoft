declare module 'oracledb' {
  export type BindParameters = Record<string, unknown> | unknown[];

  export interface ExecuteOptions {
    autoCommit?: boolean;
    outFormat?: number;
  }

  export interface ExecuteResult<T = unknown> {
    rows?: T[];
    rowsAffected?: number;
  }

  export interface Connection {
    execute<T = unknown>(
      sql: string,
      binds?: BindParameters,
      options?: ExecuteOptions
    ): Promise<ExecuteResult<T>>;
    close(): Promise<void>;
    commit(): Promise<void>;
  }

  export interface Pool {
    getConnection(): Promise<Connection>;
    close(): Promise<void>;
  }

  export interface CreatePoolOptions {
    user: string;
    password: string;
    connectionString: string;
    poolMin?: number;
    poolMax?: number;
    poolIncrement?: number;
  }

  export const OUT_FORMAT_OBJECT: number;

  export function createPool(options: CreatePoolOptions): Promise<Pool>;

  const oracledb: {
    createPool: typeof createPool;
    outFormat: number;
    OUT_FORMAT_OBJECT: number;
  };

  export default oracledb;
}
