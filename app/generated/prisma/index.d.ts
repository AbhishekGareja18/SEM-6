
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Patron
 * 
 */
export type Patron = $Result.DefaultSelection<Prisma.$PatronPayload>
/**
 * Model Admin
 * 
 */
export type Admin = $Result.DefaultSelection<Prisma.$AdminPayload>
/**
 * Model Librarian
 * 
 */
export type Librarian = $Result.DefaultSelection<Prisma.$LibrarianPayload>
/**
 * Model Student
 * 
 */
export type Student = $Result.DefaultSelection<Prisma.$StudentPayload>
/**
 * Model Faculty
 * 
 */
export type Faculty = $Result.DefaultSelection<Prisma.$FacultyPayload>
/**
 * Model Category
 * 
 */
export type Category = $Result.DefaultSelection<Prisma.$CategoryPayload>
/**
 * Model Item
 * 
 */
export type Item = $Result.DefaultSelection<Prisma.$ItemPayload>
/**
 * Model Transaction
 * 
 */
export type Transaction = $Result.DefaultSelection<Prisma.$TransactionPayload>
/**
 * Model Reservation
 * 
 */
export type Reservation = $Result.DefaultSelection<Prisma.$ReservationPayload>
/**
 * Model Fine
 * 
 */
export type Fine = $Result.DefaultSelection<Prisma.$FinePayload>
/**
 * Model Notification
 * 
 */
export type Notification = $Result.DefaultSelection<Prisma.$NotificationPayload>
/**
 * Model LibrarySettings
 * 
 */
export type LibrarySettings = $Result.DefaultSelection<Prisma.$LibrarySettingsPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Patrons
 * const patrons = await prisma.patron.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Patrons
   * const patrons = await prisma.patron.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.patron`: Exposes CRUD operations for the **Patron** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Patrons
    * const patrons = await prisma.patron.findMany()
    * ```
    */
  get patron(): Prisma.PatronDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.admin`: Exposes CRUD operations for the **Admin** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Admins
    * const admins = await prisma.admin.findMany()
    * ```
    */
  get admin(): Prisma.AdminDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.librarian`: Exposes CRUD operations for the **Librarian** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Librarians
    * const librarians = await prisma.librarian.findMany()
    * ```
    */
  get librarian(): Prisma.LibrarianDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.student`: Exposes CRUD operations for the **Student** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Students
    * const students = await prisma.student.findMany()
    * ```
    */
  get student(): Prisma.StudentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.faculty`: Exposes CRUD operations for the **Faculty** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Faculties
    * const faculties = await prisma.faculty.findMany()
    * ```
    */
  get faculty(): Prisma.FacultyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.category`: Exposes CRUD operations for the **Category** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Categories
    * const categories = await prisma.category.findMany()
    * ```
    */
  get category(): Prisma.CategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.item`: Exposes CRUD operations for the **Item** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Items
    * const items = await prisma.item.findMany()
    * ```
    */
  get item(): Prisma.ItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaction`: Exposes CRUD operations for the **Transaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transactions
    * const transactions = await prisma.transaction.findMany()
    * ```
    */
  get transaction(): Prisma.TransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.reservation`: Exposes CRUD operations for the **Reservation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reservations
    * const reservations = await prisma.reservation.findMany()
    * ```
    */
  get reservation(): Prisma.ReservationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fine`: Exposes CRUD operations for the **Fine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fines
    * const fines = await prisma.fine.findMany()
    * ```
    */
  get fine(): Prisma.FineDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notification`: Exposes CRUD operations for the **Notification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Notifications
    * const notifications = await prisma.notification.findMany()
    * ```
    */
  get notification(): Prisma.NotificationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.librarySettings`: Exposes CRUD operations for the **LibrarySettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LibrarySettings
    * const librarySettings = await prisma.librarySettings.findMany()
    * ```
    */
  get librarySettings(): Prisma.LibrarySettingsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.12.0
   * Query Engine version: 8047c96bbd92db98a2abc7c9323ce77c02c89dbc
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Patron: 'Patron',
    Admin: 'Admin',
    Librarian: 'Librarian',
    Student: 'Student',
    Faculty: 'Faculty',
    Category: 'Category',
    Item: 'Item',
    Transaction: 'Transaction',
    Reservation: 'Reservation',
    Fine: 'Fine',
    Notification: 'Notification',
    LibrarySettings: 'LibrarySettings',
    AuditLog: 'AuditLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "patron" | "admin" | "librarian" | "student" | "faculty" | "category" | "item" | "transaction" | "reservation" | "fine" | "notification" | "librarySettings" | "auditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Patron: {
        payload: Prisma.$PatronPayload<ExtArgs>
        fields: Prisma.PatronFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PatronFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PatronFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload>
          }
          findFirst: {
            args: Prisma.PatronFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PatronFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload>
          }
          findMany: {
            args: Prisma.PatronFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload>[]
          }
          create: {
            args: Prisma.PatronCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload>
          }
          createMany: {
            args: Prisma.PatronCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PatronDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload>
          }
          update: {
            args: Prisma.PatronUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload>
          }
          deleteMany: {
            args: Prisma.PatronDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PatronUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PatronUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatronPayload>
          }
          aggregate: {
            args: Prisma.PatronAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePatron>
          }
          groupBy: {
            args: Prisma.PatronGroupByArgs<ExtArgs>
            result: $Utils.Optional<PatronGroupByOutputType>[]
          }
          count: {
            args: Prisma.PatronCountArgs<ExtArgs>
            result: $Utils.Optional<PatronCountAggregateOutputType> | number
          }
        }
      }
      Admin: {
        payload: Prisma.$AdminPayload<ExtArgs>
        fields: Prisma.AdminFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdminFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdminFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findFirst: {
            args: Prisma.AdminFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdminFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          findMany: {
            args: Prisma.AdminFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>[]
          }
          create: {
            args: Prisma.AdminCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          createMany: {
            args: Prisma.AdminCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AdminDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          update: {
            args: Prisma.AdminUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          deleteMany: {
            args: Prisma.AdminDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdminUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AdminUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdminPayload>
          }
          aggregate: {
            args: Prisma.AdminAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdmin>
          }
          groupBy: {
            args: Prisma.AdminGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdminCountArgs<ExtArgs>
            result: $Utils.Optional<AdminCountAggregateOutputType> | number
          }
        }
      }
      Librarian: {
        payload: Prisma.$LibrarianPayload<ExtArgs>
        fields: Prisma.LibrarianFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LibrarianFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LibrarianFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload>
          }
          findFirst: {
            args: Prisma.LibrarianFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LibrarianFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload>
          }
          findMany: {
            args: Prisma.LibrarianFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload>[]
          }
          create: {
            args: Prisma.LibrarianCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload>
          }
          createMany: {
            args: Prisma.LibrarianCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.LibrarianDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload>
          }
          update: {
            args: Prisma.LibrarianUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload>
          }
          deleteMany: {
            args: Prisma.LibrarianDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LibrarianUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LibrarianUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarianPayload>
          }
          aggregate: {
            args: Prisma.LibrarianAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLibrarian>
          }
          groupBy: {
            args: Prisma.LibrarianGroupByArgs<ExtArgs>
            result: $Utils.Optional<LibrarianGroupByOutputType>[]
          }
          count: {
            args: Prisma.LibrarianCountArgs<ExtArgs>
            result: $Utils.Optional<LibrarianCountAggregateOutputType> | number
          }
        }
      }
      Student: {
        payload: Prisma.$StudentPayload<ExtArgs>
        fields: Prisma.StudentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findFirst: {
            args: Prisma.StudentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findMany: {
            args: Prisma.StudentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          create: {
            args: Prisma.StudentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          createMany: {
            args: Prisma.StudentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.StudentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          update: {
            args: Prisma.StudentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          deleteMany: {
            args: Prisma.StudentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.StudentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          aggregate: {
            args: Prisma.StudentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudent>
          }
          groupBy: {
            args: Prisma.StudentGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentCountArgs<ExtArgs>
            result: $Utils.Optional<StudentCountAggregateOutputType> | number
          }
        }
      }
      Faculty: {
        payload: Prisma.$FacultyPayload<ExtArgs>
        fields: Prisma.FacultyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FacultyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FacultyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload>
          }
          findFirst: {
            args: Prisma.FacultyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FacultyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload>
          }
          findMany: {
            args: Prisma.FacultyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload>[]
          }
          create: {
            args: Prisma.FacultyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload>
          }
          createMany: {
            args: Prisma.FacultyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.FacultyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload>
          }
          update: {
            args: Prisma.FacultyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload>
          }
          deleteMany: {
            args: Prisma.FacultyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FacultyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FacultyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacultyPayload>
          }
          aggregate: {
            args: Prisma.FacultyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFaculty>
          }
          groupBy: {
            args: Prisma.FacultyGroupByArgs<ExtArgs>
            result: $Utils.Optional<FacultyGroupByOutputType>[]
          }
          count: {
            args: Prisma.FacultyCountArgs<ExtArgs>
            result: $Utils.Optional<FacultyCountAggregateOutputType> | number
          }
        }
      }
      Category: {
        payload: Prisma.$CategoryPayload<ExtArgs>
        fields: Prisma.CategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findFirst: {
            args: Prisma.CategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findMany: {
            args: Prisma.CategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          create: {
            args: Prisma.CategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          createMany: {
            args: Prisma.CategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          update: {
            args: Prisma.CategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          deleteMany: {
            args: Prisma.CategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          aggregate: {
            args: Prisma.CategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCategory>
          }
          groupBy: {
            args: Prisma.CategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<CategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.CategoryCountArgs<ExtArgs>
            result: $Utils.Optional<CategoryCountAggregateOutputType> | number
          }
        }
      }
      Item: {
        payload: Prisma.$ItemPayload<ExtArgs>
        fields: Prisma.ItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          findFirst: {
            args: Prisma.ItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          findMany: {
            args: Prisma.ItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>[]
          }
          create: {
            args: Prisma.ItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          createMany: {
            args: Prisma.ItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          update: {
            args: Prisma.ItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          deleteMany: {
            args: Prisma.ItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemPayload>
          }
          aggregate: {
            args: Prisma.ItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateItem>
          }
          groupBy: {
            args: Prisma.ItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<ItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.ItemCountArgs<ExtArgs>
            result: $Utils.Optional<ItemCountAggregateOutputType> | number
          }
        }
      }
      Transaction: {
        payload: Prisma.$TransactionPayload<ExtArgs>
        fields: Prisma.TransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findFirst: {
            args: Prisma.TransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          findMany: {
            args: Prisma.TransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>[]
          }
          create: {
            args: Prisma.TransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          createMany: {
            args: Prisma.TransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.TransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          update: {
            args: Prisma.TransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          deleteMany: {
            args: Prisma.TransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransactionPayload>
          }
          aggregate: {
            args: Prisma.TransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaction>
          }
          groupBy: {
            args: Prisma.TransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransactionCountArgs<ExtArgs>
            result: $Utils.Optional<TransactionCountAggregateOutputType> | number
          }
        }
      }
      Reservation: {
        payload: Prisma.$ReservationPayload<ExtArgs>
        fields: Prisma.ReservationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReservationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReservationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload>
          }
          findFirst: {
            args: Prisma.ReservationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReservationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload>
          }
          findMany: {
            args: Prisma.ReservationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload>[]
          }
          create: {
            args: Prisma.ReservationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload>
          }
          createMany: {
            args: Prisma.ReservationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ReservationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload>
          }
          update: {
            args: Prisma.ReservationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload>
          }
          deleteMany: {
            args: Prisma.ReservationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReservationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ReservationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReservationPayload>
          }
          aggregate: {
            args: Prisma.ReservationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReservation>
          }
          groupBy: {
            args: Prisma.ReservationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReservationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReservationCountArgs<ExtArgs>
            result: $Utils.Optional<ReservationCountAggregateOutputType> | number
          }
        }
      }
      Fine: {
        payload: Prisma.$FinePayload<ExtArgs>
        fields: Prisma.FineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload>
          }
          findFirst: {
            args: Prisma.FineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload>
          }
          findMany: {
            args: Prisma.FineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload>[]
          }
          create: {
            args: Prisma.FineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload>
          }
          createMany: {
            args: Prisma.FineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.FineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload>
          }
          update: {
            args: Prisma.FineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload>
          }
          deleteMany: {
            args: Prisma.FineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinePayload>
          }
          aggregate: {
            args: Prisma.FineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFine>
          }
          groupBy: {
            args: Prisma.FineGroupByArgs<ExtArgs>
            result: $Utils.Optional<FineGroupByOutputType>[]
          }
          count: {
            args: Prisma.FineCountArgs<ExtArgs>
            result: $Utils.Optional<FineCountAggregateOutputType> | number
          }
        }
      }
      Notification: {
        payload: Prisma.$NotificationPayload<ExtArgs>
        fields: Prisma.NotificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NotificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NotificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          findFirst: {
            args: Prisma.NotificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NotificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          findMany: {
            args: Prisma.NotificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>[]
          }
          create: {
            args: Prisma.NotificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          createMany: {
            args: Prisma.NotificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.NotificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          update: {
            args: Prisma.NotificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          deleteMany: {
            args: Prisma.NotificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NotificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.NotificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          aggregate: {
            args: Prisma.NotificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotification>
          }
          groupBy: {
            args: Prisma.NotificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.NotificationCountArgs<ExtArgs>
            result: $Utils.Optional<NotificationCountAggregateOutputType> | number
          }
        }
      }
      LibrarySettings: {
        payload: Prisma.$LibrarySettingsPayload<ExtArgs>
        fields: Prisma.LibrarySettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LibrarySettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LibrarySettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload>
          }
          findFirst: {
            args: Prisma.LibrarySettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LibrarySettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload>
          }
          findMany: {
            args: Prisma.LibrarySettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload>[]
          }
          create: {
            args: Prisma.LibrarySettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload>
          }
          createMany: {
            args: Prisma.LibrarySettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.LibrarySettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload>
          }
          update: {
            args: Prisma.LibrarySettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload>
          }
          deleteMany: {
            args: Prisma.LibrarySettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LibrarySettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LibrarySettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibrarySettingsPayload>
          }
          aggregate: {
            args: Prisma.LibrarySettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLibrarySettings>
          }
          groupBy: {
            args: Prisma.LibrarySettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<LibrarySettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.LibrarySettingsCountArgs<ExtArgs>
            result: $Utils.Optional<LibrarySettingsCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    patron?: PatronOmit
    admin?: AdminOmit
    librarian?: LibrarianOmit
    student?: StudentOmit
    faculty?: FacultyOmit
    category?: CategoryOmit
    item?: ItemOmit
    transaction?: TransactionOmit
    reservation?: ReservationOmit
    fine?: FineOmit
    notification?: NotificationOmit
    librarySettings?: LibrarySettingsOmit
    auditLog?: AuditLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PatronCountOutputType
   */

  export type PatronCountOutputType = {
    borrowedItems: number
    reservations: number
    fines: number
    notifications: number
  }

  export type PatronCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    borrowedItems?: boolean | PatronCountOutputTypeCountBorrowedItemsArgs
    reservations?: boolean | PatronCountOutputTypeCountReservationsArgs
    fines?: boolean | PatronCountOutputTypeCountFinesArgs
    notifications?: boolean | PatronCountOutputTypeCountNotificationsArgs
  }

  // Custom InputTypes
  /**
   * PatronCountOutputType without action
   */
  export type PatronCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PatronCountOutputType
     */
    select?: PatronCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PatronCountOutputType without action
   */
  export type PatronCountOutputTypeCountBorrowedItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }

  /**
   * PatronCountOutputType without action
   */
  export type PatronCountOutputTypeCountReservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReservationWhereInput
  }

  /**
   * PatronCountOutputType without action
   */
  export type PatronCountOutputTypeCountFinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FineWhereInput
  }

  /**
   * PatronCountOutputType without action
   */
  export type PatronCountOutputTypeCountNotificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotificationWhereInput
  }


  /**
   * Count Type AdminCountOutputType
   */

  export type AdminCountOutputType = {
    updatedSettings: number
  }

  export type AdminCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    updatedSettings?: boolean | AdminCountOutputTypeCountUpdatedSettingsArgs
  }

  // Custom InputTypes
  /**
   * AdminCountOutputType without action
   */
  export type AdminCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AdminCountOutputType
     */
    select?: AdminCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AdminCountOutputType without action
   */
  export type AdminCountOutputTypeCountUpdatedSettingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LibrarySettingsWhereInput
  }


  /**
   * Count Type LibrarianCountOutputType
   */

  export type LibrarianCountOutputType = {
    processedTransactions: number
  }

  export type LibrarianCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    processedTransactions?: boolean | LibrarianCountOutputTypeCountProcessedTransactionsArgs
  }

  // Custom InputTypes
  /**
   * LibrarianCountOutputType without action
   */
  export type LibrarianCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarianCountOutputType
     */
    select?: LibrarianCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LibrarianCountOutputType without action
   */
  export type LibrarianCountOutputTypeCountProcessedTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }


  /**
   * Count Type CategoryCountOutputType
   */

  export type CategoryCountOutputType = {
    items: number
  }

  export type CategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | CategoryCountOutputTypeCountItemsArgs
  }

  // Custom InputTypes
  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryCountOutputType
     */
    select?: CategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeCountItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemWhereInput
  }


  /**
   * Count Type ItemCountOutputType
   */

  export type ItemCountOutputType = {
    transactions: number
    reservations: number
  }

  export type ItemCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | ItemCountOutputTypeCountTransactionsArgs
    reservations?: boolean | ItemCountOutputTypeCountReservationsArgs
  }

  // Custom InputTypes
  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemCountOutputType
     */
    select?: ItemCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
  }

  /**
   * ItemCountOutputType without action
   */
  export type ItemCountOutputTypeCountReservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReservationWhereInput
  }


  /**
   * Count Type TransactionCountOutputType
   */

  export type TransactionCountOutputType = {
    fines: number
  }

  export type TransactionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fines?: boolean | TransactionCountOutputTypeCountFinesArgs
  }

  // Custom InputTypes
  /**
   * TransactionCountOutputType without action
   */
  export type TransactionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransactionCountOutputType
     */
    select?: TransactionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransactionCountOutputType without action
   */
  export type TransactionCountOutputTypeCountFinesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FineWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Patron
   */

  export type AggregatePatron = {
    _count: PatronCountAggregateOutputType | null
    _avg: PatronAvgAggregateOutputType | null
    _sum: PatronSumAggregateOutputType | null
    _min: PatronMinAggregateOutputType | null
    _max: PatronMaxAggregateOutputType | null
  }

  export type PatronAvgAggregateOutputType = {
    patronId: number | null
  }

  export type PatronSumAggregateOutputType = {
    patronId: number | null
  }

  export type PatronMinAggregateOutputType = {
    patronId: number | null
    patronEmail: string | null
    patronPassword: string | null
    patronFirstName: string | null
    patronLastName: string | null
    isStudent: boolean | null
    isFaculty: boolean | null
    isActive: boolean | null
    patronCreatedAt: Date | null
    patronUpdatedAt: Date | null
  }

  export type PatronMaxAggregateOutputType = {
    patronId: number | null
    patronEmail: string | null
    patronPassword: string | null
    patronFirstName: string | null
    patronLastName: string | null
    isStudent: boolean | null
    isFaculty: boolean | null
    isActive: boolean | null
    patronCreatedAt: Date | null
    patronUpdatedAt: Date | null
  }

  export type PatronCountAggregateOutputType = {
    patronId: number
    patronEmail: number
    patronPassword: number
    patronFirstName: number
    patronLastName: number
    isStudent: number
    isFaculty: number
    isActive: number
    patronCreatedAt: number
    patronUpdatedAt: number
    _all: number
  }


  export type PatronAvgAggregateInputType = {
    patronId?: true
  }

  export type PatronSumAggregateInputType = {
    patronId?: true
  }

  export type PatronMinAggregateInputType = {
    patronId?: true
    patronEmail?: true
    patronPassword?: true
    patronFirstName?: true
    patronLastName?: true
    isStudent?: true
    isFaculty?: true
    isActive?: true
    patronCreatedAt?: true
    patronUpdatedAt?: true
  }

  export type PatronMaxAggregateInputType = {
    patronId?: true
    patronEmail?: true
    patronPassword?: true
    patronFirstName?: true
    patronLastName?: true
    isStudent?: true
    isFaculty?: true
    isActive?: true
    patronCreatedAt?: true
    patronUpdatedAt?: true
  }

  export type PatronCountAggregateInputType = {
    patronId?: true
    patronEmail?: true
    patronPassword?: true
    patronFirstName?: true
    patronLastName?: true
    isStudent?: true
    isFaculty?: true
    isActive?: true
    patronCreatedAt?: true
    patronUpdatedAt?: true
    _all?: true
  }

  export type PatronAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Patron to aggregate.
     */
    where?: PatronWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patrons to fetch.
     */
    orderBy?: PatronOrderByWithRelationInput | PatronOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PatronWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patrons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patrons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Patrons
    **/
    _count?: true | PatronCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PatronAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PatronSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PatronMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PatronMaxAggregateInputType
  }

  export type GetPatronAggregateType<T extends PatronAggregateArgs> = {
        [P in keyof T & keyof AggregatePatron]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePatron[P]>
      : GetScalarType<T[P], AggregatePatron[P]>
  }




  export type PatronGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PatronWhereInput
    orderBy?: PatronOrderByWithAggregationInput | PatronOrderByWithAggregationInput[]
    by: PatronScalarFieldEnum[] | PatronScalarFieldEnum
    having?: PatronScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PatronCountAggregateInputType | true
    _avg?: PatronAvgAggregateInputType
    _sum?: PatronSumAggregateInputType
    _min?: PatronMinAggregateInputType
    _max?: PatronMaxAggregateInputType
  }

  export type PatronGroupByOutputType = {
    patronId: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent: boolean
    isFaculty: boolean
    isActive: boolean
    patronCreatedAt: Date
    patronUpdatedAt: Date
    _count: PatronCountAggregateOutputType | null
    _avg: PatronAvgAggregateOutputType | null
    _sum: PatronSumAggregateOutputType | null
    _min: PatronMinAggregateOutputType | null
    _max: PatronMaxAggregateOutputType | null
  }

  type GetPatronGroupByPayload<T extends PatronGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PatronGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PatronGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PatronGroupByOutputType[P]>
            : GetScalarType<T[P], PatronGroupByOutputType[P]>
        }
      >
    >


  export type PatronSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    patronId?: boolean
    patronEmail?: boolean
    patronPassword?: boolean
    patronFirstName?: boolean
    patronLastName?: boolean
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: boolean
    patronUpdatedAt?: boolean
    studentProfile?: boolean | Patron$studentProfileArgs<ExtArgs>
    facultyProfile?: boolean | Patron$facultyProfileArgs<ExtArgs>
    borrowedItems?: boolean | Patron$borrowedItemsArgs<ExtArgs>
    reservations?: boolean | Patron$reservationsArgs<ExtArgs>
    fines?: boolean | Patron$finesArgs<ExtArgs>
    notifications?: boolean | Patron$notificationsArgs<ExtArgs>
    _count?: boolean | PatronCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["patron"]>



  export type PatronSelectScalar = {
    patronId?: boolean
    patronEmail?: boolean
    patronPassword?: boolean
    patronFirstName?: boolean
    patronLastName?: boolean
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: boolean
    patronUpdatedAt?: boolean
  }

  export type PatronOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"patronId" | "patronEmail" | "patronPassword" | "patronFirstName" | "patronLastName" | "isStudent" | "isFaculty" | "isActive" | "patronCreatedAt" | "patronUpdatedAt", ExtArgs["result"]["patron"]>
  export type PatronInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    studentProfile?: boolean | Patron$studentProfileArgs<ExtArgs>
    facultyProfile?: boolean | Patron$facultyProfileArgs<ExtArgs>
    borrowedItems?: boolean | Patron$borrowedItemsArgs<ExtArgs>
    reservations?: boolean | Patron$reservationsArgs<ExtArgs>
    fines?: boolean | Patron$finesArgs<ExtArgs>
    notifications?: boolean | Patron$notificationsArgs<ExtArgs>
    _count?: boolean | PatronCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $PatronPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Patron"
    objects: {
      studentProfile: Prisma.$StudentPayload<ExtArgs> | null
      facultyProfile: Prisma.$FacultyPayload<ExtArgs> | null
      borrowedItems: Prisma.$TransactionPayload<ExtArgs>[]
      reservations: Prisma.$ReservationPayload<ExtArgs>[]
      fines: Prisma.$FinePayload<ExtArgs>[]
      notifications: Prisma.$NotificationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      patronId: number
      patronEmail: string
      patronPassword: string
      patronFirstName: string
      patronLastName: string
      isStudent: boolean
      isFaculty: boolean
      isActive: boolean
      patronCreatedAt: Date
      patronUpdatedAt: Date
    }, ExtArgs["result"]["patron"]>
    composites: {}
  }

  type PatronGetPayload<S extends boolean | null | undefined | PatronDefaultArgs> = $Result.GetResult<Prisma.$PatronPayload, S>

  type PatronCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PatronFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PatronCountAggregateInputType | true
    }

  export interface PatronDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Patron'], meta: { name: 'Patron' } }
    /**
     * Find zero or one Patron that matches the filter.
     * @param {PatronFindUniqueArgs} args - Arguments to find a Patron
     * @example
     * // Get one Patron
     * const patron = await prisma.patron.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PatronFindUniqueArgs>(args: SelectSubset<T, PatronFindUniqueArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Patron that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PatronFindUniqueOrThrowArgs} args - Arguments to find a Patron
     * @example
     * // Get one Patron
     * const patron = await prisma.patron.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PatronFindUniqueOrThrowArgs>(args: SelectSubset<T, PatronFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Patron that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatronFindFirstArgs} args - Arguments to find a Patron
     * @example
     * // Get one Patron
     * const patron = await prisma.patron.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PatronFindFirstArgs>(args?: SelectSubset<T, PatronFindFirstArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Patron that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatronFindFirstOrThrowArgs} args - Arguments to find a Patron
     * @example
     * // Get one Patron
     * const patron = await prisma.patron.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PatronFindFirstOrThrowArgs>(args?: SelectSubset<T, PatronFindFirstOrThrowArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Patrons that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatronFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Patrons
     * const patrons = await prisma.patron.findMany()
     * 
     * // Get first 10 Patrons
     * const patrons = await prisma.patron.findMany({ take: 10 })
     * 
     * // Only select the `patronId`
     * const patronWithPatronIdOnly = await prisma.patron.findMany({ select: { patronId: true } })
     * 
     */
    findMany<T extends PatronFindManyArgs>(args?: SelectSubset<T, PatronFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Patron.
     * @param {PatronCreateArgs} args - Arguments to create a Patron.
     * @example
     * // Create one Patron
     * const Patron = await prisma.patron.create({
     *   data: {
     *     // ... data to create a Patron
     *   }
     * })
     * 
     */
    create<T extends PatronCreateArgs>(args: SelectSubset<T, PatronCreateArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Patrons.
     * @param {PatronCreateManyArgs} args - Arguments to create many Patrons.
     * @example
     * // Create many Patrons
     * const patron = await prisma.patron.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PatronCreateManyArgs>(args?: SelectSubset<T, PatronCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Patron.
     * @param {PatronDeleteArgs} args - Arguments to delete one Patron.
     * @example
     * // Delete one Patron
     * const Patron = await prisma.patron.delete({
     *   where: {
     *     // ... filter to delete one Patron
     *   }
     * })
     * 
     */
    delete<T extends PatronDeleteArgs>(args: SelectSubset<T, PatronDeleteArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Patron.
     * @param {PatronUpdateArgs} args - Arguments to update one Patron.
     * @example
     * // Update one Patron
     * const patron = await prisma.patron.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PatronUpdateArgs>(args: SelectSubset<T, PatronUpdateArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Patrons.
     * @param {PatronDeleteManyArgs} args - Arguments to filter Patrons to delete.
     * @example
     * // Delete a few Patrons
     * const { count } = await prisma.patron.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PatronDeleteManyArgs>(args?: SelectSubset<T, PatronDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Patrons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatronUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Patrons
     * const patron = await prisma.patron.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PatronUpdateManyArgs>(args: SelectSubset<T, PatronUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Patron.
     * @param {PatronUpsertArgs} args - Arguments to update or create a Patron.
     * @example
     * // Update or create a Patron
     * const patron = await prisma.patron.upsert({
     *   create: {
     *     // ... data to create a Patron
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Patron we want to update
     *   }
     * })
     */
    upsert<T extends PatronUpsertArgs>(args: SelectSubset<T, PatronUpsertArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Patrons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatronCountArgs} args - Arguments to filter Patrons to count.
     * @example
     * // Count the number of Patrons
     * const count = await prisma.patron.count({
     *   where: {
     *     // ... the filter for the Patrons we want to count
     *   }
     * })
    **/
    count<T extends PatronCountArgs>(
      args?: Subset<T, PatronCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PatronCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Patron.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatronAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PatronAggregateArgs>(args: Subset<T, PatronAggregateArgs>): Prisma.PrismaPromise<GetPatronAggregateType<T>>

    /**
     * Group by Patron.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatronGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PatronGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PatronGroupByArgs['orderBy'] }
        : { orderBy?: PatronGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PatronGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPatronGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Patron model
   */
  readonly fields: PatronFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Patron.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PatronClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    studentProfile<T extends Patron$studentProfileArgs<ExtArgs> = {}>(args?: Subset<T, Patron$studentProfileArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    facultyProfile<T extends Patron$facultyProfileArgs<ExtArgs> = {}>(args?: Subset<T, Patron$facultyProfileArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    borrowedItems<T extends Patron$borrowedItemsArgs<ExtArgs> = {}>(args?: Subset<T, Patron$borrowedItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reservations<T extends Patron$reservationsArgs<ExtArgs> = {}>(args?: Subset<T, Patron$reservationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    fines<T extends Patron$finesArgs<ExtArgs> = {}>(args?: Subset<T, Patron$finesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notifications<T extends Patron$notificationsArgs<ExtArgs> = {}>(args?: Subset<T, Patron$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Patron model
   */
  interface PatronFieldRefs {
    readonly patronId: FieldRef<"Patron", 'Int'>
    readonly patronEmail: FieldRef<"Patron", 'String'>
    readonly patronPassword: FieldRef<"Patron", 'String'>
    readonly patronFirstName: FieldRef<"Patron", 'String'>
    readonly patronLastName: FieldRef<"Patron", 'String'>
    readonly isStudent: FieldRef<"Patron", 'Boolean'>
    readonly isFaculty: FieldRef<"Patron", 'Boolean'>
    readonly isActive: FieldRef<"Patron", 'Boolean'>
    readonly patronCreatedAt: FieldRef<"Patron", 'DateTime'>
    readonly patronUpdatedAt: FieldRef<"Patron", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Patron findUnique
   */
  export type PatronFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * Filter, which Patron to fetch.
     */
    where: PatronWhereUniqueInput
  }

  /**
   * Patron findUniqueOrThrow
   */
  export type PatronFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * Filter, which Patron to fetch.
     */
    where: PatronWhereUniqueInput
  }

  /**
   * Patron findFirst
   */
  export type PatronFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * Filter, which Patron to fetch.
     */
    where?: PatronWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patrons to fetch.
     */
    orderBy?: PatronOrderByWithRelationInput | PatronOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Patrons.
     */
    cursor?: PatronWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patrons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patrons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Patrons.
     */
    distinct?: PatronScalarFieldEnum | PatronScalarFieldEnum[]
  }

  /**
   * Patron findFirstOrThrow
   */
  export type PatronFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * Filter, which Patron to fetch.
     */
    where?: PatronWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patrons to fetch.
     */
    orderBy?: PatronOrderByWithRelationInput | PatronOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Patrons.
     */
    cursor?: PatronWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patrons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patrons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Patrons.
     */
    distinct?: PatronScalarFieldEnum | PatronScalarFieldEnum[]
  }

  /**
   * Patron findMany
   */
  export type PatronFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * Filter, which Patrons to fetch.
     */
    where?: PatronWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patrons to fetch.
     */
    orderBy?: PatronOrderByWithRelationInput | PatronOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Patrons.
     */
    cursor?: PatronWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patrons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patrons.
     */
    skip?: number
    distinct?: PatronScalarFieldEnum | PatronScalarFieldEnum[]
  }

  /**
   * Patron create
   */
  export type PatronCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * The data needed to create a Patron.
     */
    data: XOR<PatronCreateInput, PatronUncheckedCreateInput>
  }

  /**
   * Patron createMany
   */
  export type PatronCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Patrons.
     */
    data: PatronCreateManyInput | PatronCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Patron update
   */
  export type PatronUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * The data needed to update a Patron.
     */
    data: XOR<PatronUpdateInput, PatronUncheckedUpdateInput>
    /**
     * Choose, which Patron to update.
     */
    where: PatronWhereUniqueInput
  }

  /**
   * Patron updateMany
   */
  export type PatronUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Patrons.
     */
    data: XOR<PatronUpdateManyMutationInput, PatronUncheckedUpdateManyInput>
    /**
     * Filter which Patrons to update
     */
    where?: PatronWhereInput
    /**
     * Limit how many Patrons to update.
     */
    limit?: number
  }

  /**
   * Patron upsert
   */
  export type PatronUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * The filter to search for the Patron to update in case it exists.
     */
    where: PatronWhereUniqueInput
    /**
     * In case the Patron found by the `where` argument doesn't exist, create a new Patron with this data.
     */
    create: XOR<PatronCreateInput, PatronUncheckedCreateInput>
    /**
     * In case the Patron was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PatronUpdateInput, PatronUncheckedUpdateInput>
  }

  /**
   * Patron delete
   */
  export type PatronDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
    /**
     * Filter which Patron to delete.
     */
    where: PatronWhereUniqueInput
  }

  /**
   * Patron deleteMany
   */
  export type PatronDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Patrons to delete
     */
    where?: PatronWhereInput
    /**
     * Limit how many Patrons to delete.
     */
    limit?: number
  }

  /**
   * Patron.studentProfile
   */
  export type Patron$studentProfileArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    where?: StudentWhereInput
  }

  /**
   * Patron.facultyProfile
   */
  export type Patron$facultyProfileArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    where?: FacultyWhereInput
  }

  /**
   * Patron.borrowedItems
   */
  export type Patron$borrowedItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    cursor?: TransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Patron.reservations
   */
  export type Patron$reservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    where?: ReservationWhereInput
    orderBy?: ReservationOrderByWithRelationInput | ReservationOrderByWithRelationInput[]
    cursor?: ReservationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReservationScalarFieldEnum | ReservationScalarFieldEnum[]
  }

  /**
   * Patron.fines
   */
  export type Patron$finesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    where?: FineWhereInput
    orderBy?: FineOrderByWithRelationInput | FineOrderByWithRelationInput[]
    cursor?: FineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FineScalarFieldEnum | FineScalarFieldEnum[]
  }

  /**
   * Patron.notifications
   */
  export type Patron$notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    where?: NotificationWhereInput
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    cursor?: NotificationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Patron without action
   */
  export type PatronDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patron
     */
    select?: PatronSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patron
     */
    omit?: PatronOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatronInclude<ExtArgs> | null
  }


  /**
   * Model Admin
   */

  export type AggregateAdmin = {
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  export type AdminAvgAggregateOutputType = {
    adminId: number | null
  }

  export type AdminSumAggregateOutputType = {
    adminId: number | null
  }

  export type AdminMinAggregateOutputType = {
    adminId: number | null
    adminEmail: string | null
    adminPassword: string | null
    adminFirstName: string | null
    adminLastName: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AdminMaxAggregateOutputType = {
    adminId: number | null
    adminEmail: string | null
    adminPassword: string | null
    adminFirstName: string | null
    adminLastName: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AdminCountAggregateOutputType = {
    adminId: number
    adminEmail: number
    adminPassword: number
    adminFirstName: number
    adminLastName: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AdminAvgAggregateInputType = {
    adminId?: true
  }

  export type AdminSumAggregateInputType = {
    adminId?: true
  }

  export type AdminMinAggregateInputType = {
    adminId?: true
    adminEmail?: true
    adminPassword?: true
    adminFirstName?: true
    adminLastName?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AdminMaxAggregateInputType = {
    adminId?: true
    adminEmail?: true
    adminPassword?: true
    adminFirstName?: true
    adminLastName?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AdminCountAggregateInputType = {
    adminId?: true
    adminEmail?: true
    adminPassword?: true
    adminFirstName?: true
    adminLastName?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AdminAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admin to aggregate.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Admins
    **/
    _count?: true | AdminCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AdminAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AdminSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminMaxAggregateInputType
  }

  export type GetAdminAggregateType<T extends AdminAggregateArgs> = {
        [P in keyof T & keyof AggregateAdmin]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdmin[P]>
      : GetScalarType<T[P], AggregateAdmin[P]>
  }




  export type AdminGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdminWhereInput
    orderBy?: AdminOrderByWithAggregationInput | AdminOrderByWithAggregationInput[]
    by: AdminScalarFieldEnum[] | AdminScalarFieldEnum
    having?: AdminScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminCountAggregateInputType | true
    _avg?: AdminAvgAggregateInputType
    _sum?: AdminSumAggregateInputType
    _min?: AdminMinAggregateInputType
    _max?: AdminMaxAggregateInputType
  }

  export type AdminGroupByOutputType = {
    adminId: number
    adminEmail: string
    adminPassword: string
    adminFirstName: string
    adminLastName: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: AdminCountAggregateOutputType | null
    _avg: AdminAvgAggregateOutputType | null
    _sum: AdminSumAggregateOutputType | null
    _min: AdminMinAggregateOutputType | null
    _max: AdminMaxAggregateOutputType | null
  }

  type GetAdminGroupByPayload<T extends AdminGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminGroupByOutputType[P]>
            : GetScalarType<T[P], AdminGroupByOutputType[P]>
        }
      >
    >


  export type AdminSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    adminId?: boolean
    adminEmail?: boolean
    adminPassword?: boolean
    adminFirstName?: boolean
    adminLastName?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    updatedSettings?: boolean | Admin$updatedSettingsArgs<ExtArgs>
    _count?: boolean | AdminCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["admin"]>



  export type AdminSelectScalar = {
    adminId?: boolean
    adminEmail?: boolean
    adminPassword?: boolean
    adminFirstName?: boolean
    adminLastName?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AdminOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"adminId" | "adminEmail" | "adminPassword" | "adminFirstName" | "adminLastName" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["admin"]>
  export type AdminInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    updatedSettings?: boolean | Admin$updatedSettingsArgs<ExtArgs>
    _count?: boolean | AdminCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $AdminPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Admin"
    objects: {
      updatedSettings: Prisma.$LibrarySettingsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      adminId: number
      adminEmail: string
      adminPassword: string
      adminFirstName: string
      adminLastName: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["admin"]>
    composites: {}
  }

  type AdminGetPayload<S extends boolean | null | undefined | AdminDefaultArgs> = $Result.GetResult<Prisma.$AdminPayload, S>

  type AdminCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdminFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdminCountAggregateInputType | true
    }

  export interface AdminDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Admin'], meta: { name: 'Admin' } }
    /**
     * Find zero or one Admin that matches the filter.
     * @param {AdminFindUniqueArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdminFindUniqueArgs>(args: SelectSubset<T, AdminFindUniqueArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Admin that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdminFindUniqueOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdminFindUniqueOrThrowArgs>(args: SelectSubset<T, AdminFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Admin that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdminFindFirstArgs>(args?: SelectSubset<T, AdminFindFirstArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Admin that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindFirstOrThrowArgs} args - Arguments to find a Admin
     * @example
     * // Get one Admin
     * const admin = await prisma.admin.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdminFindFirstOrThrowArgs>(args?: SelectSubset<T, AdminFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Admins that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Admins
     * const admins = await prisma.admin.findMany()
     * 
     * // Get first 10 Admins
     * const admins = await prisma.admin.findMany({ take: 10 })
     * 
     * // Only select the `adminId`
     * const adminWithAdminIdOnly = await prisma.admin.findMany({ select: { adminId: true } })
     * 
     */
    findMany<T extends AdminFindManyArgs>(args?: SelectSubset<T, AdminFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Admin.
     * @param {AdminCreateArgs} args - Arguments to create a Admin.
     * @example
     * // Create one Admin
     * const Admin = await prisma.admin.create({
     *   data: {
     *     // ... data to create a Admin
     *   }
     * })
     * 
     */
    create<T extends AdminCreateArgs>(args: SelectSubset<T, AdminCreateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Admins.
     * @param {AdminCreateManyArgs} args - Arguments to create many Admins.
     * @example
     * // Create many Admins
     * const admin = await prisma.admin.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdminCreateManyArgs>(args?: SelectSubset<T, AdminCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Admin.
     * @param {AdminDeleteArgs} args - Arguments to delete one Admin.
     * @example
     * // Delete one Admin
     * const Admin = await prisma.admin.delete({
     *   where: {
     *     // ... filter to delete one Admin
     *   }
     * })
     * 
     */
    delete<T extends AdminDeleteArgs>(args: SelectSubset<T, AdminDeleteArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Admin.
     * @param {AdminUpdateArgs} args - Arguments to update one Admin.
     * @example
     * // Update one Admin
     * const admin = await prisma.admin.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdminUpdateArgs>(args: SelectSubset<T, AdminUpdateArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Admins.
     * @param {AdminDeleteManyArgs} args - Arguments to filter Admins to delete.
     * @example
     * // Delete a few Admins
     * const { count } = await prisma.admin.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdminDeleteManyArgs>(args?: SelectSubset<T, AdminDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Admins
     * const admin = await prisma.admin.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdminUpdateManyArgs>(args: SelectSubset<T, AdminUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Admin.
     * @param {AdminUpsertArgs} args - Arguments to update or create a Admin.
     * @example
     * // Update or create a Admin
     * const admin = await prisma.admin.upsert({
     *   create: {
     *     // ... data to create a Admin
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Admin we want to update
     *   }
     * })
     */
    upsert<T extends AdminUpsertArgs>(args: SelectSubset<T, AdminUpsertArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Admins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminCountArgs} args - Arguments to filter Admins to count.
     * @example
     * // Count the number of Admins
     * const count = await prisma.admin.count({
     *   where: {
     *     // ... the filter for the Admins we want to count
     *   }
     * })
    **/
    count<T extends AdminCountArgs>(
      args?: Subset<T, AdminCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AdminAggregateArgs>(args: Subset<T, AdminAggregateArgs>): Prisma.PrismaPromise<GetAdminAggregateType<T>>

    /**
     * Group by Admin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AdminGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdminGroupByArgs['orderBy'] }
        : { orderBy?: AdminGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AdminGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Admin model
   */
  readonly fields: AdminFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Admin.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdminClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    updatedSettings<T extends Admin$updatedSettingsArgs<ExtArgs> = {}>(args?: Subset<T, Admin$updatedSettingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Admin model
   */
  interface AdminFieldRefs {
    readonly adminId: FieldRef<"Admin", 'Int'>
    readonly adminEmail: FieldRef<"Admin", 'String'>
    readonly adminPassword: FieldRef<"Admin", 'String'>
    readonly adminFirstName: FieldRef<"Admin", 'String'>
    readonly adminLastName: FieldRef<"Admin", 'String'>
    readonly isActive: FieldRef<"Admin", 'Boolean'>
    readonly createdAt: FieldRef<"Admin", 'DateTime'>
    readonly updatedAt: FieldRef<"Admin", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Admin findUnique
   */
  export type AdminFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findUniqueOrThrow
   */
  export type AdminFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin findFirst
   */
  export type AdminFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findFirstOrThrow
   */
  export type AdminFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admin to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Admins.
     */
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin findMany
   */
  export type AdminFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter, which Admins to fetch.
     */
    where?: AdminWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Admins to fetch.
     */
    orderBy?: AdminOrderByWithRelationInput | AdminOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Admins.
     */
    cursor?: AdminWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Admins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Admins.
     */
    skip?: number
    distinct?: AdminScalarFieldEnum | AdminScalarFieldEnum[]
  }

  /**
   * Admin create
   */
  export type AdminCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The data needed to create a Admin.
     */
    data: XOR<AdminCreateInput, AdminUncheckedCreateInput>
  }

  /**
   * Admin createMany
   */
  export type AdminCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Admins.
     */
    data: AdminCreateManyInput | AdminCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Admin update
   */
  export type AdminUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The data needed to update a Admin.
     */
    data: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
    /**
     * Choose, which Admin to update.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin updateMany
   */
  export type AdminUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Admins.
     */
    data: XOR<AdminUpdateManyMutationInput, AdminUncheckedUpdateManyInput>
    /**
     * Filter which Admins to update
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to update.
     */
    limit?: number
  }

  /**
   * Admin upsert
   */
  export type AdminUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * The filter to search for the Admin to update in case it exists.
     */
    where: AdminWhereUniqueInput
    /**
     * In case the Admin found by the `where` argument doesn't exist, create a new Admin with this data.
     */
    create: XOR<AdminCreateInput, AdminUncheckedCreateInput>
    /**
     * In case the Admin was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdminUpdateInput, AdminUncheckedUpdateInput>
  }

  /**
   * Admin delete
   */
  export type AdminDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    /**
     * Filter which Admin to delete.
     */
    where: AdminWhereUniqueInput
  }

  /**
   * Admin deleteMany
   */
  export type AdminDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Admins to delete
     */
    where?: AdminWhereInput
    /**
     * Limit how many Admins to delete.
     */
    limit?: number
  }

  /**
   * Admin.updatedSettings
   */
  export type Admin$updatedSettingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    where?: LibrarySettingsWhereInput
    orderBy?: LibrarySettingsOrderByWithRelationInput | LibrarySettingsOrderByWithRelationInput[]
    cursor?: LibrarySettingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LibrarySettingsScalarFieldEnum | LibrarySettingsScalarFieldEnum[]
  }

  /**
   * Admin without action
   */
  export type AdminDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
  }


  /**
   * Model Librarian
   */

  export type AggregateLibrarian = {
    _count: LibrarianCountAggregateOutputType | null
    _avg: LibrarianAvgAggregateOutputType | null
    _sum: LibrarianSumAggregateOutputType | null
    _min: LibrarianMinAggregateOutputType | null
    _max: LibrarianMaxAggregateOutputType | null
  }

  export type LibrarianAvgAggregateOutputType = {
    librarianId: number | null
  }

  export type LibrarianSumAggregateOutputType = {
    librarianId: number | null
  }

  export type LibrarianMinAggregateOutputType = {
    librarianId: number | null
    librarianEmail: string | null
    librarianPassword: string | null
    librarianFirstName: string | null
    librarianLastName: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LibrarianMaxAggregateOutputType = {
    librarianId: number | null
    librarianEmail: string | null
    librarianPassword: string | null
    librarianFirstName: string | null
    librarianLastName: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LibrarianCountAggregateOutputType = {
    librarianId: number
    librarianEmail: number
    librarianPassword: number
    librarianFirstName: number
    librarianLastName: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LibrarianAvgAggregateInputType = {
    librarianId?: true
  }

  export type LibrarianSumAggregateInputType = {
    librarianId?: true
  }

  export type LibrarianMinAggregateInputType = {
    librarianId?: true
    librarianEmail?: true
    librarianPassword?: true
    librarianFirstName?: true
    librarianLastName?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LibrarianMaxAggregateInputType = {
    librarianId?: true
    librarianEmail?: true
    librarianPassword?: true
    librarianFirstName?: true
    librarianLastName?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LibrarianCountAggregateInputType = {
    librarianId?: true
    librarianEmail?: true
    librarianPassword?: true
    librarianFirstName?: true
    librarianLastName?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LibrarianAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Librarian to aggregate.
     */
    where?: LibrarianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Librarians to fetch.
     */
    orderBy?: LibrarianOrderByWithRelationInput | LibrarianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LibrarianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Librarians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Librarians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Librarians
    **/
    _count?: true | LibrarianCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LibrarianAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LibrarianSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LibrarianMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LibrarianMaxAggregateInputType
  }

  export type GetLibrarianAggregateType<T extends LibrarianAggregateArgs> = {
        [P in keyof T & keyof AggregateLibrarian]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLibrarian[P]>
      : GetScalarType<T[P], AggregateLibrarian[P]>
  }




  export type LibrarianGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LibrarianWhereInput
    orderBy?: LibrarianOrderByWithAggregationInput | LibrarianOrderByWithAggregationInput[]
    by: LibrarianScalarFieldEnum[] | LibrarianScalarFieldEnum
    having?: LibrarianScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LibrarianCountAggregateInputType | true
    _avg?: LibrarianAvgAggregateInputType
    _sum?: LibrarianSumAggregateInputType
    _min?: LibrarianMinAggregateInputType
    _max?: LibrarianMaxAggregateInputType
  }

  export type LibrarianGroupByOutputType = {
    librarianId: number
    librarianEmail: string
    librarianPassword: string
    librarianFirstName: string
    librarianLastName: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: LibrarianCountAggregateOutputType | null
    _avg: LibrarianAvgAggregateOutputType | null
    _sum: LibrarianSumAggregateOutputType | null
    _min: LibrarianMinAggregateOutputType | null
    _max: LibrarianMaxAggregateOutputType | null
  }

  type GetLibrarianGroupByPayload<T extends LibrarianGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LibrarianGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LibrarianGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LibrarianGroupByOutputType[P]>
            : GetScalarType<T[P], LibrarianGroupByOutputType[P]>
        }
      >
    >


  export type LibrarianSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    librarianId?: boolean
    librarianEmail?: boolean
    librarianPassword?: boolean
    librarianFirstName?: boolean
    librarianLastName?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    processedTransactions?: boolean | Librarian$processedTransactionsArgs<ExtArgs>
    _count?: boolean | LibrarianCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["librarian"]>



  export type LibrarianSelectScalar = {
    librarianId?: boolean
    librarianEmail?: boolean
    librarianPassword?: boolean
    librarianFirstName?: boolean
    librarianLastName?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LibrarianOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"librarianId" | "librarianEmail" | "librarianPassword" | "librarianFirstName" | "librarianLastName" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["librarian"]>
  export type LibrarianInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    processedTransactions?: boolean | Librarian$processedTransactionsArgs<ExtArgs>
    _count?: boolean | LibrarianCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $LibrarianPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Librarian"
    objects: {
      processedTransactions: Prisma.$TransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      librarianId: number
      librarianEmail: string
      librarianPassword: string
      librarianFirstName: string
      librarianLastName: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["librarian"]>
    composites: {}
  }

  type LibrarianGetPayload<S extends boolean | null | undefined | LibrarianDefaultArgs> = $Result.GetResult<Prisma.$LibrarianPayload, S>

  type LibrarianCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LibrarianFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LibrarianCountAggregateInputType | true
    }

  export interface LibrarianDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Librarian'], meta: { name: 'Librarian' } }
    /**
     * Find zero or one Librarian that matches the filter.
     * @param {LibrarianFindUniqueArgs} args - Arguments to find a Librarian
     * @example
     * // Get one Librarian
     * const librarian = await prisma.librarian.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LibrarianFindUniqueArgs>(args: SelectSubset<T, LibrarianFindUniqueArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Librarian that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LibrarianFindUniqueOrThrowArgs} args - Arguments to find a Librarian
     * @example
     * // Get one Librarian
     * const librarian = await prisma.librarian.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LibrarianFindUniqueOrThrowArgs>(args: SelectSubset<T, LibrarianFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Librarian that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarianFindFirstArgs} args - Arguments to find a Librarian
     * @example
     * // Get one Librarian
     * const librarian = await prisma.librarian.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LibrarianFindFirstArgs>(args?: SelectSubset<T, LibrarianFindFirstArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Librarian that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarianFindFirstOrThrowArgs} args - Arguments to find a Librarian
     * @example
     * // Get one Librarian
     * const librarian = await prisma.librarian.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LibrarianFindFirstOrThrowArgs>(args?: SelectSubset<T, LibrarianFindFirstOrThrowArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Librarians that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarianFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Librarians
     * const librarians = await prisma.librarian.findMany()
     * 
     * // Get first 10 Librarians
     * const librarians = await prisma.librarian.findMany({ take: 10 })
     * 
     * // Only select the `librarianId`
     * const librarianWithLibrarianIdOnly = await prisma.librarian.findMany({ select: { librarianId: true } })
     * 
     */
    findMany<T extends LibrarianFindManyArgs>(args?: SelectSubset<T, LibrarianFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Librarian.
     * @param {LibrarianCreateArgs} args - Arguments to create a Librarian.
     * @example
     * // Create one Librarian
     * const Librarian = await prisma.librarian.create({
     *   data: {
     *     // ... data to create a Librarian
     *   }
     * })
     * 
     */
    create<T extends LibrarianCreateArgs>(args: SelectSubset<T, LibrarianCreateArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Librarians.
     * @param {LibrarianCreateManyArgs} args - Arguments to create many Librarians.
     * @example
     * // Create many Librarians
     * const librarian = await prisma.librarian.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LibrarianCreateManyArgs>(args?: SelectSubset<T, LibrarianCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Librarian.
     * @param {LibrarianDeleteArgs} args - Arguments to delete one Librarian.
     * @example
     * // Delete one Librarian
     * const Librarian = await prisma.librarian.delete({
     *   where: {
     *     // ... filter to delete one Librarian
     *   }
     * })
     * 
     */
    delete<T extends LibrarianDeleteArgs>(args: SelectSubset<T, LibrarianDeleteArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Librarian.
     * @param {LibrarianUpdateArgs} args - Arguments to update one Librarian.
     * @example
     * // Update one Librarian
     * const librarian = await prisma.librarian.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LibrarianUpdateArgs>(args: SelectSubset<T, LibrarianUpdateArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Librarians.
     * @param {LibrarianDeleteManyArgs} args - Arguments to filter Librarians to delete.
     * @example
     * // Delete a few Librarians
     * const { count } = await prisma.librarian.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LibrarianDeleteManyArgs>(args?: SelectSubset<T, LibrarianDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Librarians.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarianUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Librarians
     * const librarian = await prisma.librarian.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LibrarianUpdateManyArgs>(args: SelectSubset<T, LibrarianUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Librarian.
     * @param {LibrarianUpsertArgs} args - Arguments to update or create a Librarian.
     * @example
     * // Update or create a Librarian
     * const librarian = await prisma.librarian.upsert({
     *   create: {
     *     // ... data to create a Librarian
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Librarian we want to update
     *   }
     * })
     */
    upsert<T extends LibrarianUpsertArgs>(args: SelectSubset<T, LibrarianUpsertArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Librarians.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarianCountArgs} args - Arguments to filter Librarians to count.
     * @example
     * // Count the number of Librarians
     * const count = await prisma.librarian.count({
     *   where: {
     *     // ... the filter for the Librarians we want to count
     *   }
     * })
    **/
    count<T extends LibrarianCountArgs>(
      args?: Subset<T, LibrarianCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LibrarianCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Librarian.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarianAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LibrarianAggregateArgs>(args: Subset<T, LibrarianAggregateArgs>): Prisma.PrismaPromise<GetLibrarianAggregateType<T>>

    /**
     * Group by Librarian.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarianGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LibrarianGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LibrarianGroupByArgs['orderBy'] }
        : { orderBy?: LibrarianGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LibrarianGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLibrarianGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Librarian model
   */
  readonly fields: LibrarianFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Librarian.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LibrarianClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    processedTransactions<T extends Librarian$processedTransactionsArgs<ExtArgs> = {}>(args?: Subset<T, Librarian$processedTransactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Librarian model
   */
  interface LibrarianFieldRefs {
    readonly librarianId: FieldRef<"Librarian", 'Int'>
    readonly librarianEmail: FieldRef<"Librarian", 'String'>
    readonly librarianPassword: FieldRef<"Librarian", 'String'>
    readonly librarianFirstName: FieldRef<"Librarian", 'String'>
    readonly librarianLastName: FieldRef<"Librarian", 'String'>
    readonly isActive: FieldRef<"Librarian", 'Boolean'>
    readonly createdAt: FieldRef<"Librarian", 'DateTime'>
    readonly updatedAt: FieldRef<"Librarian", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Librarian findUnique
   */
  export type LibrarianFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * Filter, which Librarian to fetch.
     */
    where: LibrarianWhereUniqueInput
  }

  /**
   * Librarian findUniqueOrThrow
   */
  export type LibrarianFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * Filter, which Librarian to fetch.
     */
    where: LibrarianWhereUniqueInput
  }

  /**
   * Librarian findFirst
   */
  export type LibrarianFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * Filter, which Librarian to fetch.
     */
    where?: LibrarianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Librarians to fetch.
     */
    orderBy?: LibrarianOrderByWithRelationInput | LibrarianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Librarians.
     */
    cursor?: LibrarianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Librarians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Librarians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Librarians.
     */
    distinct?: LibrarianScalarFieldEnum | LibrarianScalarFieldEnum[]
  }

  /**
   * Librarian findFirstOrThrow
   */
  export type LibrarianFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * Filter, which Librarian to fetch.
     */
    where?: LibrarianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Librarians to fetch.
     */
    orderBy?: LibrarianOrderByWithRelationInput | LibrarianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Librarians.
     */
    cursor?: LibrarianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Librarians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Librarians.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Librarians.
     */
    distinct?: LibrarianScalarFieldEnum | LibrarianScalarFieldEnum[]
  }

  /**
   * Librarian findMany
   */
  export type LibrarianFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * Filter, which Librarians to fetch.
     */
    where?: LibrarianWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Librarians to fetch.
     */
    orderBy?: LibrarianOrderByWithRelationInput | LibrarianOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Librarians.
     */
    cursor?: LibrarianWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Librarians from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Librarians.
     */
    skip?: number
    distinct?: LibrarianScalarFieldEnum | LibrarianScalarFieldEnum[]
  }

  /**
   * Librarian create
   */
  export type LibrarianCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * The data needed to create a Librarian.
     */
    data: XOR<LibrarianCreateInput, LibrarianUncheckedCreateInput>
  }

  /**
   * Librarian createMany
   */
  export type LibrarianCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Librarians.
     */
    data: LibrarianCreateManyInput | LibrarianCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Librarian update
   */
  export type LibrarianUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * The data needed to update a Librarian.
     */
    data: XOR<LibrarianUpdateInput, LibrarianUncheckedUpdateInput>
    /**
     * Choose, which Librarian to update.
     */
    where: LibrarianWhereUniqueInput
  }

  /**
   * Librarian updateMany
   */
  export type LibrarianUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Librarians.
     */
    data: XOR<LibrarianUpdateManyMutationInput, LibrarianUncheckedUpdateManyInput>
    /**
     * Filter which Librarians to update
     */
    where?: LibrarianWhereInput
    /**
     * Limit how many Librarians to update.
     */
    limit?: number
  }

  /**
   * Librarian upsert
   */
  export type LibrarianUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * The filter to search for the Librarian to update in case it exists.
     */
    where: LibrarianWhereUniqueInput
    /**
     * In case the Librarian found by the `where` argument doesn't exist, create a new Librarian with this data.
     */
    create: XOR<LibrarianCreateInput, LibrarianUncheckedCreateInput>
    /**
     * In case the Librarian was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LibrarianUpdateInput, LibrarianUncheckedUpdateInput>
  }

  /**
   * Librarian delete
   */
  export type LibrarianDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    /**
     * Filter which Librarian to delete.
     */
    where: LibrarianWhereUniqueInput
  }

  /**
   * Librarian deleteMany
   */
  export type LibrarianDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Librarians to delete
     */
    where?: LibrarianWhereInput
    /**
     * Limit how many Librarians to delete.
     */
    limit?: number
  }

  /**
   * Librarian.processedTransactions
   */
  export type Librarian$processedTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    cursor?: TransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Librarian without action
   */
  export type LibrarianDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
  }


  /**
   * Model Student
   */

  export type AggregateStudent = {
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  export type StudentAvgAggregateOutputType = {
    studentId: number | null
    studentSemester: number | null
    studentRollNo: number | null
    studentEnrollmentNumber: number | null
    studentYear: number | null
    patronId: number | null
  }

  export type StudentSumAggregateOutputType = {
    studentId: number | null
    studentSemester: number | null
    studentRollNo: number | null
    studentEnrollmentNumber: number | null
    studentYear: number | null
    patronId: number | null
  }

  export type StudentMinAggregateOutputType = {
    studentId: number | null
    studentDepartment: string | null
    studentSemester: number | null
    studentRollNo: number | null
    studentEnrollmentNumber: number | null
    studentProfileImage: string | null
    studentYear: number | null
    patronId: number | null
  }

  export type StudentMaxAggregateOutputType = {
    studentId: number | null
    studentDepartment: string | null
    studentSemester: number | null
    studentRollNo: number | null
    studentEnrollmentNumber: number | null
    studentProfileImage: string | null
    studentYear: number | null
    patronId: number | null
  }

  export type StudentCountAggregateOutputType = {
    studentId: number
    studentDepartment: number
    studentSemester: number
    studentRollNo: number
    studentEnrollmentNumber: number
    studentProfileImage: number
    studentYear: number
    patronId: number
    _all: number
  }


  export type StudentAvgAggregateInputType = {
    studentId?: true
    studentSemester?: true
    studentRollNo?: true
    studentEnrollmentNumber?: true
    studentYear?: true
    patronId?: true
  }

  export type StudentSumAggregateInputType = {
    studentId?: true
    studentSemester?: true
    studentRollNo?: true
    studentEnrollmentNumber?: true
    studentYear?: true
    patronId?: true
  }

  export type StudentMinAggregateInputType = {
    studentId?: true
    studentDepartment?: true
    studentSemester?: true
    studentRollNo?: true
    studentEnrollmentNumber?: true
    studentProfileImage?: true
    studentYear?: true
    patronId?: true
  }

  export type StudentMaxAggregateInputType = {
    studentId?: true
    studentDepartment?: true
    studentSemester?: true
    studentRollNo?: true
    studentEnrollmentNumber?: true
    studentProfileImage?: true
    studentYear?: true
    patronId?: true
  }

  export type StudentCountAggregateInputType = {
    studentId?: true
    studentDepartment?: true
    studentSemester?: true
    studentRollNo?: true
    studentEnrollmentNumber?: true
    studentProfileImage?: true
    studentYear?: true
    patronId?: true
    _all?: true
  }

  export type StudentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Student to aggregate.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Students
    **/
    _count?: true | StudentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentMaxAggregateInputType
  }

  export type GetStudentAggregateType<T extends StudentAggregateArgs> = {
        [P in keyof T & keyof AggregateStudent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudent[P]>
      : GetScalarType<T[P], AggregateStudent[P]>
  }




  export type StudentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentWhereInput
    orderBy?: StudentOrderByWithAggregationInput | StudentOrderByWithAggregationInput[]
    by: StudentScalarFieldEnum[] | StudentScalarFieldEnum
    having?: StudentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentCountAggregateInputType | true
    _avg?: StudentAvgAggregateInputType
    _sum?: StudentSumAggregateInputType
    _min?: StudentMinAggregateInputType
    _max?: StudentMaxAggregateInputType
  }

  export type StudentGroupByOutputType = {
    studentId: number
    studentDepartment: string | null
    studentSemester: number | null
    studentRollNo: number | null
    studentEnrollmentNumber: number | null
    studentProfileImage: string | null
    studentYear: number | null
    patronId: number
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  type GetStudentGroupByPayload<T extends StudentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentGroupByOutputType[P]>
            : GetScalarType<T[P], StudentGroupByOutputType[P]>
        }
      >
    >


  export type StudentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    studentId?: boolean
    studentDepartment?: boolean
    studentSemester?: boolean
    studentRollNo?: boolean
    studentEnrollmentNumber?: boolean
    studentProfileImage?: boolean
    studentYear?: boolean
    patronId?: boolean
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>



  export type StudentSelectScalar = {
    studentId?: boolean
    studentDepartment?: boolean
    studentSemester?: boolean
    studentRollNo?: boolean
    studentEnrollmentNumber?: boolean
    studentProfileImage?: boolean
    studentYear?: boolean
    patronId?: boolean
  }

  export type StudentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"studentId" | "studentDepartment" | "studentSemester" | "studentRollNo" | "studentEnrollmentNumber" | "studentProfileImage" | "studentYear" | "patronId", ExtArgs["result"]["student"]>
  export type StudentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }

  export type $StudentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Student"
    objects: {
      patron: Prisma.$PatronPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      studentId: number
      studentDepartment: string | null
      studentSemester: number | null
      studentRollNo: number | null
      studentEnrollmentNumber: number | null
      studentProfileImage: string | null
      studentYear: number | null
      patronId: number
    }, ExtArgs["result"]["student"]>
    composites: {}
  }

  type StudentGetPayload<S extends boolean | null | undefined | StudentDefaultArgs> = $Result.GetResult<Prisma.$StudentPayload, S>

  type StudentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentCountAggregateInputType | true
    }

  export interface StudentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Student'], meta: { name: 'Student' } }
    /**
     * Find zero or one Student that matches the filter.
     * @param {StudentFindUniqueArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentFindUniqueArgs>(args: SelectSubset<T, StudentFindUniqueArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Student that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentFindUniqueOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentFindFirstArgs>(args?: SelectSubset<T, StudentFindFirstArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Students that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Students
     * const students = await prisma.student.findMany()
     * 
     * // Get first 10 Students
     * const students = await prisma.student.findMany({ take: 10 })
     * 
     * // Only select the `studentId`
     * const studentWithStudentIdOnly = await prisma.student.findMany({ select: { studentId: true } })
     * 
     */
    findMany<T extends StudentFindManyArgs>(args?: SelectSubset<T, StudentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Student.
     * @param {StudentCreateArgs} args - Arguments to create a Student.
     * @example
     * // Create one Student
     * const Student = await prisma.student.create({
     *   data: {
     *     // ... data to create a Student
     *   }
     * })
     * 
     */
    create<T extends StudentCreateArgs>(args: SelectSubset<T, StudentCreateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Students.
     * @param {StudentCreateManyArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentCreateManyArgs>(args?: SelectSubset<T, StudentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Student.
     * @param {StudentDeleteArgs} args - Arguments to delete one Student.
     * @example
     * // Delete one Student
     * const Student = await prisma.student.delete({
     *   where: {
     *     // ... filter to delete one Student
     *   }
     * })
     * 
     */
    delete<T extends StudentDeleteArgs>(args: SelectSubset<T, StudentDeleteArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Student.
     * @param {StudentUpdateArgs} args - Arguments to update one Student.
     * @example
     * // Update one Student
     * const student = await prisma.student.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentUpdateArgs>(args: SelectSubset<T, StudentUpdateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Students.
     * @param {StudentDeleteManyArgs} args - Arguments to filter Students to delete.
     * @example
     * // Delete a few Students
     * const { count } = await prisma.student.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentDeleteManyArgs>(args?: SelectSubset<T, StudentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentUpdateManyArgs>(args: SelectSubset<T, StudentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Student.
     * @param {StudentUpsertArgs} args - Arguments to update or create a Student.
     * @example
     * // Update or create a Student
     * const student = await prisma.student.upsert({
     *   create: {
     *     // ... data to create a Student
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Student we want to update
     *   }
     * })
     */
    upsert<T extends StudentUpsertArgs>(args: SelectSubset<T, StudentUpsertArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentCountArgs} args - Arguments to filter Students to count.
     * @example
     * // Count the number of Students
     * const count = await prisma.student.count({
     *   where: {
     *     // ... the filter for the Students we want to count
     *   }
     * })
    **/
    count<T extends StudentCountArgs>(
      args?: Subset<T, StudentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentAggregateArgs>(args: Subset<T, StudentAggregateArgs>): Prisma.PrismaPromise<GetStudentAggregateType<T>>

    /**
     * Group by Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentGroupByArgs['orderBy'] }
        : { orderBy?: StudentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Student model
   */
  readonly fields: StudentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Student.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    patron<T extends PatronDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatronDefaultArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Student model
   */
  interface StudentFieldRefs {
    readonly studentId: FieldRef<"Student", 'Int'>
    readonly studentDepartment: FieldRef<"Student", 'String'>
    readonly studentSemester: FieldRef<"Student", 'Int'>
    readonly studentRollNo: FieldRef<"Student", 'Int'>
    readonly studentEnrollmentNumber: FieldRef<"Student", 'Int'>
    readonly studentProfileImage: FieldRef<"Student", 'String'>
    readonly studentYear: FieldRef<"Student", 'Int'>
    readonly patronId: FieldRef<"Student", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Student findUnique
   */
  export type StudentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findUniqueOrThrow
   */
  export type StudentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findFirst
   */
  export type StudentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findFirstOrThrow
   */
  export type StudentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findMany
   */
  export type StudentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Students to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student create
   */
  export type StudentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to create a Student.
     */
    data: XOR<StudentCreateInput, StudentUncheckedCreateInput>
  }

  /**
   * Student createMany
   */
  export type StudentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Student update
   */
  export type StudentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to update a Student.
     */
    data: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
    /**
     * Choose, which Student to update.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student updateMany
   */
  export type StudentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to update.
     */
    limit?: number
  }

  /**
   * Student upsert
   */
  export type StudentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The filter to search for the Student to update in case it exists.
     */
    where: StudentWhereUniqueInput
    /**
     * In case the Student found by the `where` argument doesn't exist, create a new Student with this data.
     */
    create: XOR<StudentCreateInput, StudentUncheckedCreateInput>
    /**
     * In case the Student was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
  }

  /**
   * Student delete
   */
  export type StudentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter which Student to delete.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student deleteMany
   */
  export type StudentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Students to delete
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to delete.
     */
    limit?: number
  }

  /**
   * Student without action
   */
  export type StudentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
  }


  /**
   * Model Faculty
   */

  export type AggregateFaculty = {
    _count: FacultyCountAggregateOutputType | null
    _avg: FacultyAvgAggregateOutputType | null
    _sum: FacultySumAggregateOutputType | null
    _min: FacultyMinAggregateOutputType | null
    _max: FacultyMaxAggregateOutputType | null
  }

  export type FacultyAvgAggregateOutputType = {
    facultyId: number | null
    patronId: number | null
  }

  export type FacultySumAggregateOutputType = {
    facultyId: number | null
    patronId: number | null
  }

  export type FacultyMinAggregateOutputType = {
    facultyId: number | null
    facultyDepartment: string | null
    facultyProfileImage: string | null
    facultyDesignation: string | null
    patronId: number | null
  }

  export type FacultyMaxAggregateOutputType = {
    facultyId: number | null
    facultyDepartment: string | null
    facultyProfileImage: string | null
    facultyDesignation: string | null
    patronId: number | null
  }

  export type FacultyCountAggregateOutputType = {
    facultyId: number
    facultyDepartment: number
    facultyProfileImage: number
    facultyDesignation: number
    patronId: number
    _all: number
  }


  export type FacultyAvgAggregateInputType = {
    facultyId?: true
    patronId?: true
  }

  export type FacultySumAggregateInputType = {
    facultyId?: true
    patronId?: true
  }

  export type FacultyMinAggregateInputType = {
    facultyId?: true
    facultyDepartment?: true
    facultyProfileImage?: true
    facultyDesignation?: true
    patronId?: true
  }

  export type FacultyMaxAggregateInputType = {
    facultyId?: true
    facultyDepartment?: true
    facultyProfileImage?: true
    facultyDesignation?: true
    patronId?: true
  }

  export type FacultyCountAggregateInputType = {
    facultyId?: true
    facultyDepartment?: true
    facultyProfileImage?: true
    facultyDesignation?: true
    patronId?: true
    _all?: true
  }

  export type FacultyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Faculty to aggregate.
     */
    where?: FacultyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faculties to fetch.
     */
    orderBy?: FacultyOrderByWithRelationInput | FacultyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FacultyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faculties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faculties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Faculties
    **/
    _count?: true | FacultyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FacultyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FacultySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FacultyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FacultyMaxAggregateInputType
  }

  export type GetFacultyAggregateType<T extends FacultyAggregateArgs> = {
        [P in keyof T & keyof AggregateFaculty]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFaculty[P]>
      : GetScalarType<T[P], AggregateFaculty[P]>
  }




  export type FacultyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FacultyWhereInput
    orderBy?: FacultyOrderByWithAggregationInput | FacultyOrderByWithAggregationInput[]
    by: FacultyScalarFieldEnum[] | FacultyScalarFieldEnum
    having?: FacultyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FacultyCountAggregateInputType | true
    _avg?: FacultyAvgAggregateInputType
    _sum?: FacultySumAggregateInputType
    _min?: FacultyMinAggregateInputType
    _max?: FacultyMaxAggregateInputType
  }

  export type FacultyGroupByOutputType = {
    facultyId: number
    facultyDepartment: string | null
    facultyProfileImage: string | null
    facultyDesignation: string | null
    patronId: number
    _count: FacultyCountAggregateOutputType | null
    _avg: FacultyAvgAggregateOutputType | null
    _sum: FacultySumAggregateOutputType | null
    _min: FacultyMinAggregateOutputType | null
    _max: FacultyMaxAggregateOutputType | null
  }

  type GetFacultyGroupByPayload<T extends FacultyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FacultyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FacultyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FacultyGroupByOutputType[P]>
            : GetScalarType<T[P], FacultyGroupByOutputType[P]>
        }
      >
    >


  export type FacultySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    facultyId?: boolean
    facultyDepartment?: boolean
    facultyProfileImage?: boolean
    facultyDesignation?: boolean
    patronId?: boolean
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["faculty"]>



  export type FacultySelectScalar = {
    facultyId?: boolean
    facultyDepartment?: boolean
    facultyProfileImage?: boolean
    facultyDesignation?: boolean
    patronId?: boolean
  }

  export type FacultyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"facultyId" | "facultyDepartment" | "facultyProfileImage" | "facultyDesignation" | "patronId", ExtArgs["result"]["faculty"]>
  export type FacultyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }

  export type $FacultyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Faculty"
    objects: {
      patron: Prisma.$PatronPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      facultyId: number
      facultyDepartment: string | null
      facultyProfileImage: string | null
      facultyDesignation: string | null
      patronId: number
    }, ExtArgs["result"]["faculty"]>
    composites: {}
  }

  type FacultyGetPayload<S extends boolean | null | undefined | FacultyDefaultArgs> = $Result.GetResult<Prisma.$FacultyPayload, S>

  type FacultyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FacultyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FacultyCountAggregateInputType | true
    }

  export interface FacultyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Faculty'], meta: { name: 'Faculty' } }
    /**
     * Find zero or one Faculty that matches the filter.
     * @param {FacultyFindUniqueArgs} args - Arguments to find a Faculty
     * @example
     * // Get one Faculty
     * const faculty = await prisma.faculty.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FacultyFindUniqueArgs>(args: SelectSubset<T, FacultyFindUniqueArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Faculty that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FacultyFindUniqueOrThrowArgs} args - Arguments to find a Faculty
     * @example
     * // Get one Faculty
     * const faculty = await prisma.faculty.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FacultyFindUniqueOrThrowArgs>(args: SelectSubset<T, FacultyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Faculty that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacultyFindFirstArgs} args - Arguments to find a Faculty
     * @example
     * // Get one Faculty
     * const faculty = await prisma.faculty.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FacultyFindFirstArgs>(args?: SelectSubset<T, FacultyFindFirstArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Faculty that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacultyFindFirstOrThrowArgs} args - Arguments to find a Faculty
     * @example
     * // Get one Faculty
     * const faculty = await prisma.faculty.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FacultyFindFirstOrThrowArgs>(args?: SelectSubset<T, FacultyFindFirstOrThrowArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Faculties that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacultyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Faculties
     * const faculties = await prisma.faculty.findMany()
     * 
     * // Get first 10 Faculties
     * const faculties = await prisma.faculty.findMany({ take: 10 })
     * 
     * // Only select the `facultyId`
     * const facultyWithFacultyIdOnly = await prisma.faculty.findMany({ select: { facultyId: true } })
     * 
     */
    findMany<T extends FacultyFindManyArgs>(args?: SelectSubset<T, FacultyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Faculty.
     * @param {FacultyCreateArgs} args - Arguments to create a Faculty.
     * @example
     * // Create one Faculty
     * const Faculty = await prisma.faculty.create({
     *   data: {
     *     // ... data to create a Faculty
     *   }
     * })
     * 
     */
    create<T extends FacultyCreateArgs>(args: SelectSubset<T, FacultyCreateArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Faculties.
     * @param {FacultyCreateManyArgs} args - Arguments to create many Faculties.
     * @example
     * // Create many Faculties
     * const faculty = await prisma.faculty.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FacultyCreateManyArgs>(args?: SelectSubset<T, FacultyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Faculty.
     * @param {FacultyDeleteArgs} args - Arguments to delete one Faculty.
     * @example
     * // Delete one Faculty
     * const Faculty = await prisma.faculty.delete({
     *   where: {
     *     // ... filter to delete one Faculty
     *   }
     * })
     * 
     */
    delete<T extends FacultyDeleteArgs>(args: SelectSubset<T, FacultyDeleteArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Faculty.
     * @param {FacultyUpdateArgs} args - Arguments to update one Faculty.
     * @example
     * // Update one Faculty
     * const faculty = await prisma.faculty.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FacultyUpdateArgs>(args: SelectSubset<T, FacultyUpdateArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Faculties.
     * @param {FacultyDeleteManyArgs} args - Arguments to filter Faculties to delete.
     * @example
     * // Delete a few Faculties
     * const { count } = await prisma.faculty.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FacultyDeleteManyArgs>(args?: SelectSubset<T, FacultyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Faculties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacultyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Faculties
     * const faculty = await prisma.faculty.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FacultyUpdateManyArgs>(args: SelectSubset<T, FacultyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Faculty.
     * @param {FacultyUpsertArgs} args - Arguments to update or create a Faculty.
     * @example
     * // Update or create a Faculty
     * const faculty = await prisma.faculty.upsert({
     *   create: {
     *     // ... data to create a Faculty
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Faculty we want to update
     *   }
     * })
     */
    upsert<T extends FacultyUpsertArgs>(args: SelectSubset<T, FacultyUpsertArgs<ExtArgs>>): Prisma__FacultyClient<$Result.GetResult<Prisma.$FacultyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Faculties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacultyCountArgs} args - Arguments to filter Faculties to count.
     * @example
     * // Count the number of Faculties
     * const count = await prisma.faculty.count({
     *   where: {
     *     // ... the filter for the Faculties we want to count
     *   }
     * })
    **/
    count<T extends FacultyCountArgs>(
      args?: Subset<T, FacultyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FacultyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Faculty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacultyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FacultyAggregateArgs>(args: Subset<T, FacultyAggregateArgs>): Prisma.PrismaPromise<GetFacultyAggregateType<T>>

    /**
     * Group by Faculty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacultyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FacultyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FacultyGroupByArgs['orderBy'] }
        : { orderBy?: FacultyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FacultyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFacultyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Faculty model
   */
  readonly fields: FacultyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Faculty.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FacultyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    patron<T extends PatronDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatronDefaultArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Faculty model
   */
  interface FacultyFieldRefs {
    readonly facultyId: FieldRef<"Faculty", 'Int'>
    readonly facultyDepartment: FieldRef<"Faculty", 'String'>
    readonly facultyProfileImage: FieldRef<"Faculty", 'String'>
    readonly facultyDesignation: FieldRef<"Faculty", 'String'>
    readonly patronId: FieldRef<"Faculty", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Faculty findUnique
   */
  export type FacultyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * Filter, which Faculty to fetch.
     */
    where: FacultyWhereUniqueInput
  }

  /**
   * Faculty findUniqueOrThrow
   */
  export type FacultyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * Filter, which Faculty to fetch.
     */
    where: FacultyWhereUniqueInput
  }

  /**
   * Faculty findFirst
   */
  export type FacultyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * Filter, which Faculty to fetch.
     */
    where?: FacultyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faculties to fetch.
     */
    orderBy?: FacultyOrderByWithRelationInput | FacultyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Faculties.
     */
    cursor?: FacultyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faculties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faculties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Faculties.
     */
    distinct?: FacultyScalarFieldEnum | FacultyScalarFieldEnum[]
  }

  /**
   * Faculty findFirstOrThrow
   */
  export type FacultyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * Filter, which Faculty to fetch.
     */
    where?: FacultyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faculties to fetch.
     */
    orderBy?: FacultyOrderByWithRelationInput | FacultyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Faculties.
     */
    cursor?: FacultyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faculties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faculties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Faculties.
     */
    distinct?: FacultyScalarFieldEnum | FacultyScalarFieldEnum[]
  }

  /**
   * Faculty findMany
   */
  export type FacultyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * Filter, which Faculties to fetch.
     */
    where?: FacultyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Faculties to fetch.
     */
    orderBy?: FacultyOrderByWithRelationInput | FacultyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Faculties.
     */
    cursor?: FacultyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Faculties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Faculties.
     */
    skip?: number
    distinct?: FacultyScalarFieldEnum | FacultyScalarFieldEnum[]
  }

  /**
   * Faculty create
   */
  export type FacultyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * The data needed to create a Faculty.
     */
    data: XOR<FacultyCreateInput, FacultyUncheckedCreateInput>
  }

  /**
   * Faculty createMany
   */
  export type FacultyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Faculties.
     */
    data: FacultyCreateManyInput | FacultyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Faculty update
   */
  export type FacultyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * The data needed to update a Faculty.
     */
    data: XOR<FacultyUpdateInput, FacultyUncheckedUpdateInput>
    /**
     * Choose, which Faculty to update.
     */
    where: FacultyWhereUniqueInput
  }

  /**
   * Faculty updateMany
   */
  export type FacultyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Faculties.
     */
    data: XOR<FacultyUpdateManyMutationInput, FacultyUncheckedUpdateManyInput>
    /**
     * Filter which Faculties to update
     */
    where?: FacultyWhereInput
    /**
     * Limit how many Faculties to update.
     */
    limit?: number
  }

  /**
   * Faculty upsert
   */
  export type FacultyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * The filter to search for the Faculty to update in case it exists.
     */
    where: FacultyWhereUniqueInput
    /**
     * In case the Faculty found by the `where` argument doesn't exist, create a new Faculty with this data.
     */
    create: XOR<FacultyCreateInput, FacultyUncheckedCreateInput>
    /**
     * In case the Faculty was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FacultyUpdateInput, FacultyUncheckedUpdateInput>
  }

  /**
   * Faculty delete
   */
  export type FacultyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
    /**
     * Filter which Faculty to delete.
     */
    where: FacultyWhereUniqueInput
  }

  /**
   * Faculty deleteMany
   */
  export type FacultyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Faculties to delete
     */
    where?: FacultyWhereInput
    /**
     * Limit how many Faculties to delete.
     */
    limit?: number
  }

  /**
   * Faculty without action
   */
  export type FacultyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Faculty
     */
    select?: FacultySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Faculty
     */
    omit?: FacultyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacultyInclude<ExtArgs> | null
  }


  /**
   * Model Category
   */

  export type AggregateCategory = {
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  export type CategoryAvgAggregateOutputType = {
    categoryId: number | null
  }

  export type CategorySumAggregateOutputType = {
    categoryId: number | null
  }

  export type CategoryMinAggregateOutputType = {
    categoryId: number | null
    categoryName: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CategoryMaxAggregateOutputType = {
    categoryId: number | null
    categoryName: string | null
    description: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CategoryCountAggregateOutputType = {
    categoryId: number
    categoryName: number
    description: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CategoryAvgAggregateInputType = {
    categoryId?: true
  }

  export type CategorySumAggregateInputType = {
    categoryId?: true
  }

  export type CategoryMinAggregateInputType = {
    categoryId?: true
    categoryName?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CategoryMaxAggregateInputType = {
    categoryId?: true
    categoryName?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CategoryCountAggregateInputType = {
    categoryId?: true
    categoryName?: true
    description?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Category to aggregate.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Categories
    **/
    _count?: true | CategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CategoryMaxAggregateInputType
  }

  export type GetCategoryAggregateType<T extends CategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCategory[P]>
      : GetScalarType<T[P], AggregateCategory[P]>
  }




  export type CategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryWhereInput
    orderBy?: CategoryOrderByWithAggregationInput | CategoryOrderByWithAggregationInput[]
    by: CategoryScalarFieldEnum[] | CategoryScalarFieldEnum
    having?: CategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CategoryCountAggregateInputType | true
    _avg?: CategoryAvgAggregateInputType
    _sum?: CategorySumAggregateInputType
    _min?: CategoryMinAggregateInputType
    _max?: CategoryMaxAggregateInputType
  }

  export type CategoryGroupByOutputType = {
    categoryId: number
    categoryName: string
    description: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  type GetCategoryGroupByPayload<T extends CategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CategoryGroupByOutputType[P]>
            : GetScalarType<T[P], CategoryGroupByOutputType[P]>
        }
      >
    >


  export type CategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    categoryId?: boolean
    categoryName?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    items?: boolean | Category$itemsArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["category"]>



  export type CategorySelectScalar = {
    categoryId?: boolean
    categoryName?: boolean
    description?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"categoryId" | "categoryName" | "description" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["category"]>
  export type CategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | Category$itemsArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $CategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Category"
    objects: {
      items: Prisma.$ItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      categoryId: number
      categoryName: string
      description: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["category"]>
    composites: {}
  }

  type CategoryGetPayload<S extends boolean | null | undefined | CategoryDefaultArgs> = $Result.GetResult<Prisma.$CategoryPayload, S>

  type CategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CategoryCountAggregateInputType | true
    }

  export interface CategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Category'], meta: { name: 'Category' } }
    /**
     * Find zero or one Category that matches the filter.
     * @param {CategoryFindUniqueArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CategoryFindUniqueArgs>(args: SelectSubset<T, CategoryFindUniqueArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Category that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CategoryFindUniqueOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, CategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Category that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CategoryFindFirstArgs>(args?: SelectSubset<T, CategoryFindFirstArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Category that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, CategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Categories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Categories
     * const categories = await prisma.category.findMany()
     * 
     * // Get first 10 Categories
     * const categories = await prisma.category.findMany({ take: 10 })
     * 
     * // Only select the `categoryId`
     * const categoryWithCategoryIdOnly = await prisma.category.findMany({ select: { categoryId: true } })
     * 
     */
    findMany<T extends CategoryFindManyArgs>(args?: SelectSubset<T, CategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Category.
     * @param {CategoryCreateArgs} args - Arguments to create a Category.
     * @example
     * // Create one Category
     * const Category = await prisma.category.create({
     *   data: {
     *     // ... data to create a Category
     *   }
     * })
     * 
     */
    create<T extends CategoryCreateArgs>(args: SelectSubset<T, CategoryCreateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Categories.
     * @param {CategoryCreateManyArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CategoryCreateManyArgs>(args?: SelectSubset<T, CategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Category.
     * @param {CategoryDeleteArgs} args - Arguments to delete one Category.
     * @example
     * // Delete one Category
     * const Category = await prisma.category.delete({
     *   where: {
     *     // ... filter to delete one Category
     *   }
     * })
     * 
     */
    delete<T extends CategoryDeleteArgs>(args: SelectSubset<T, CategoryDeleteArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Category.
     * @param {CategoryUpdateArgs} args - Arguments to update one Category.
     * @example
     * // Update one Category
     * const category = await prisma.category.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CategoryUpdateArgs>(args: SelectSubset<T, CategoryUpdateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Categories.
     * @param {CategoryDeleteManyArgs} args - Arguments to filter Categories to delete.
     * @example
     * // Delete a few Categories
     * const { count } = await prisma.category.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CategoryDeleteManyArgs>(args?: SelectSubset<T, CategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Categories
     * const category = await prisma.category.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CategoryUpdateManyArgs>(args: SelectSubset<T, CategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Category.
     * @param {CategoryUpsertArgs} args - Arguments to update or create a Category.
     * @example
     * // Update or create a Category
     * const category = await prisma.category.upsert({
     *   create: {
     *     // ... data to create a Category
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Category we want to update
     *   }
     * })
     */
    upsert<T extends CategoryUpsertArgs>(args: SelectSubset<T, CategoryUpsertArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryCountArgs} args - Arguments to filter Categories to count.
     * @example
     * // Count the number of Categories
     * const count = await prisma.category.count({
     *   where: {
     *     // ... the filter for the Categories we want to count
     *   }
     * })
    **/
    count<T extends CategoryCountArgs>(
      args?: Subset<T, CategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CategoryAggregateArgs>(args: Subset<T, CategoryAggregateArgs>): Prisma.PrismaPromise<GetCategoryAggregateType<T>>

    /**
     * Group by Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CategoryGroupByArgs['orderBy'] }
        : { orderBy?: CategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Category model
   */
  readonly fields: CategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Category.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    items<T extends Category$itemsArgs<ExtArgs> = {}>(args?: Subset<T, Category$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Category model
   */
  interface CategoryFieldRefs {
    readonly categoryId: FieldRef<"Category", 'Int'>
    readonly categoryName: FieldRef<"Category", 'String'>
    readonly description: FieldRef<"Category", 'String'>
    readonly isActive: FieldRef<"Category", 'Boolean'>
    readonly createdAt: FieldRef<"Category", 'DateTime'>
    readonly updatedAt: FieldRef<"Category", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Category findUnique
   */
  export type CategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findUniqueOrThrow
   */
  export type CategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findFirst
   */
  export type CategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findFirstOrThrow
   */
  export type CategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findMany
   */
  export type CategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Categories to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category create
   */
  export type CategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a Category.
     */
    data: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
  }

  /**
   * Category createMany
   */
  export type CategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Categories.
     */
    data: CategoryCreateManyInput | CategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Category update
   */
  export type CategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a Category.
     */
    data: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
    /**
     * Choose, which Category to update.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category updateMany
   */
  export type CategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Categories.
     */
    data: XOR<CategoryUpdateManyMutationInput, CategoryUncheckedUpdateManyInput>
    /**
     * Filter which Categories to update
     */
    where?: CategoryWhereInput
    /**
     * Limit how many Categories to update.
     */
    limit?: number
  }

  /**
   * Category upsert
   */
  export type CategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the Category to update in case it exists.
     */
    where: CategoryWhereUniqueInput
    /**
     * In case the Category found by the `where` argument doesn't exist, create a new Category with this data.
     */
    create: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
    /**
     * In case the Category was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
  }

  /**
   * Category delete
   */
  export type CategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter which Category to delete.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category deleteMany
   */
  export type CategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Categories to delete
     */
    where?: CategoryWhereInput
    /**
     * Limit how many Categories to delete.
     */
    limit?: number
  }

  /**
   * Category.items
   */
  export type Category$itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    where?: ItemWhereInput
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    cursor?: ItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Category without action
   */
  export type CategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
  }


  /**
   * Model Item
   */

  export type AggregateItem = {
    _count: ItemCountAggregateOutputType | null
    _avg: ItemAvgAggregateOutputType | null
    _sum: ItemSumAggregateOutputType | null
    _min: ItemMinAggregateOutputType | null
    _max: ItemMaxAggregateOutputType | null
  }

  export type ItemAvgAggregateOutputType = {
    itemId: number | null
    price: number | null
    totalCopies: number | null
    availableCopies: number | null
    publicationYear: number | null
    categoryId: number | null
  }

  export type ItemSumAggregateOutputType = {
    itemId: number | null
    price: number | null
    totalCopies: number | null
    availableCopies: number | null
    publicationYear: number | null
    categoryId: number | null
  }

  export type ItemMinAggregateOutputType = {
    itemId: number | null
    title: string | null
    author: string | null
    isbn: string | null
    subject: string | null
    keywords: string | null
    itemType: string | null
    price: number | null
    imageUrl: string | null
    totalCopies: number | null
    availableCopies: number | null
    isVisible: boolean | null
    description: string | null
    publicationYear: number | null
    publisher: string | null
    language: string | null
    location: string | null
    createdAt: Date | null
    updatedAt: Date | null
    categoryId: number | null
  }

  export type ItemMaxAggregateOutputType = {
    itemId: number | null
    title: string | null
    author: string | null
    isbn: string | null
    subject: string | null
    keywords: string | null
    itemType: string | null
    price: number | null
    imageUrl: string | null
    totalCopies: number | null
    availableCopies: number | null
    isVisible: boolean | null
    description: string | null
    publicationYear: number | null
    publisher: string | null
    language: string | null
    location: string | null
    createdAt: Date | null
    updatedAt: Date | null
    categoryId: number | null
  }

  export type ItemCountAggregateOutputType = {
    itemId: number
    title: number
    author: number
    isbn: number
    subject: number
    keywords: number
    itemType: number
    price: number
    imageUrl: number
    totalCopies: number
    availableCopies: number
    isVisible: number
    description: number
    publicationYear: number
    publisher: number
    language: number
    location: number
    createdAt: number
    updatedAt: number
    categoryId: number
    _all: number
  }


  export type ItemAvgAggregateInputType = {
    itemId?: true
    price?: true
    totalCopies?: true
    availableCopies?: true
    publicationYear?: true
    categoryId?: true
  }

  export type ItemSumAggregateInputType = {
    itemId?: true
    price?: true
    totalCopies?: true
    availableCopies?: true
    publicationYear?: true
    categoryId?: true
  }

  export type ItemMinAggregateInputType = {
    itemId?: true
    title?: true
    author?: true
    isbn?: true
    subject?: true
    keywords?: true
    itemType?: true
    price?: true
    imageUrl?: true
    totalCopies?: true
    availableCopies?: true
    isVisible?: true
    description?: true
    publicationYear?: true
    publisher?: true
    language?: true
    location?: true
    createdAt?: true
    updatedAt?: true
    categoryId?: true
  }

  export type ItemMaxAggregateInputType = {
    itemId?: true
    title?: true
    author?: true
    isbn?: true
    subject?: true
    keywords?: true
    itemType?: true
    price?: true
    imageUrl?: true
    totalCopies?: true
    availableCopies?: true
    isVisible?: true
    description?: true
    publicationYear?: true
    publisher?: true
    language?: true
    location?: true
    createdAt?: true
    updatedAt?: true
    categoryId?: true
  }

  export type ItemCountAggregateInputType = {
    itemId?: true
    title?: true
    author?: true
    isbn?: true
    subject?: true
    keywords?: true
    itemType?: true
    price?: true
    imageUrl?: true
    totalCopies?: true
    availableCopies?: true
    isVisible?: true
    description?: true
    publicationYear?: true
    publisher?: true
    language?: true
    location?: true
    createdAt?: true
    updatedAt?: true
    categoryId?: true
    _all?: true
  }

  export type ItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Item to aggregate.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Items
    **/
    _count?: true | ItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ItemMaxAggregateInputType
  }

  export type GetItemAggregateType<T extends ItemAggregateArgs> = {
        [P in keyof T & keyof AggregateItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateItem[P]>
      : GetScalarType<T[P], AggregateItem[P]>
  }




  export type ItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemWhereInput
    orderBy?: ItemOrderByWithAggregationInput | ItemOrderByWithAggregationInput[]
    by: ItemScalarFieldEnum[] | ItemScalarFieldEnum
    having?: ItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ItemCountAggregateInputType | true
    _avg?: ItemAvgAggregateInputType
    _sum?: ItemSumAggregateInputType
    _min?: ItemMinAggregateInputType
    _max?: ItemMaxAggregateInputType
  }

  export type ItemGroupByOutputType = {
    itemId: number
    title: string
    author: string
    isbn: string | null
    subject: string | null
    keywords: string | null
    itemType: string
    price: number
    imageUrl: string | null
    totalCopies: number
    availableCopies: number
    isVisible: boolean
    description: string | null
    publicationYear: number | null
    publisher: string | null
    language: string | null
    location: string | null
    createdAt: Date
    updatedAt: Date
    categoryId: number | null
    _count: ItemCountAggregateOutputType | null
    _avg: ItemAvgAggregateOutputType | null
    _sum: ItemSumAggregateOutputType | null
    _min: ItemMinAggregateOutputType | null
    _max: ItemMaxAggregateOutputType | null
  }

  type GetItemGroupByPayload<T extends ItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ItemGroupByOutputType[P]>
            : GetScalarType<T[P], ItemGroupByOutputType[P]>
        }
      >
    >


  export type ItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    itemId?: boolean
    title?: boolean
    author?: boolean
    isbn?: boolean
    subject?: boolean
    keywords?: boolean
    itemType?: boolean
    price?: boolean
    imageUrl?: boolean
    totalCopies?: boolean
    availableCopies?: boolean
    isVisible?: boolean
    description?: boolean
    publicationYear?: boolean
    publisher?: boolean
    language?: boolean
    location?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    categoryId?: boolean
    category?: boolean | Item$categoryArgs<ExtArgs>
    transactions?: boolean | Item$transactionsArgs<ExtArgs>
    reservations?: boolean | Item$reservationsArgs<ExtArgs>
    _count?: boolean | ItemCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["item"]>



  export type ItemSelectScalar = {
    itemId?: boolean
    title?: boolean
    author?: boolean
    isbn?: boolean
    subject?: boolean
    keywords?: boolean
    itemType?: boolean
    price?: boolean
    imageUrl?: boolean
    totalCopies?: boolean
    availableCopies?: boolean
    isVisible?: boolean
    description?: boolean
    publicationYear?: boolean
    publisher?: boolean
    language?: boolean
    location?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    categoryId?: boolean
  }

  export type ItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"itemId" | "title" | "author" | "isbn" | "subject" | "keywords" | "itemType" | "price" | "imageUrl" | "totalCopies" | "availableCopies" | "isVisible" | "description" | "publicationYear" | "publisher" | "language" | "location" | "createdAt" | "updatedAt" | "categoryId", ExtArgs["result"]["item"]>
  export type ItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | Item$categoryArgs<ExtArgs>
    transactions?: boolean | Item$transactionsArgs<ExtArgs>
    reservations?: boolean | Item$reservationsArgs<ExtArgs>
    _count?: boolean | ItemCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Item"
    objects: {
      category: Prisma.$CategoryPayload<ExtArgs> | null
      transactions: Prisma.$TransactionPayload<ExtArgs>[]
      reservations: Prisma.$ReservationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      itemId: number
      title: string
      author: string
      isbn: string | null
      subject: string | null
      keywords: string | null
      itemType: string
      price: number
      imageUrl: string | null
      totalCopies: number
      availableCopies: number
      isVisible: boolean
      description: string | null
      publicationYear: number | null
      publisher: string | null
      language: string | null
      location: string | null
      createdAt: Date
      updatedAt: Date
      categoryId: number | null
    }, ExtArgs["result"]["item"]>
    composites: {}
  }

  type ItemGetPayload<S extends boolean | null | undefined | ItemDefaultArgs> = $Result.GetResult<Prisma.$ItemPayload, S>

  type ItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ItemCountAggregateInputType | true
    }

  export interface ItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Item'], meta: { name: 'Item' } }
    /**
     * Find zero or one Item that matches the filter.
     * @param {ItemFindUniqueArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ItemFindUniqueArgs>(args: SelectSubset<T, ItemFindUniqueArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Item that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ItemFindUniqueOrThrowArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ItemFindUniqueOrThrowArgs>(args: SelectSubset<T, ItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Item that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindFirstArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ItemFindFirstArgs>(args?: SelectSubset<T, ItemFindFirstArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Item that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindFirstOrThrowArgs} args - Arguments to find a Item
     * @example
     * // Get one Item
     * const item = await prisma.item.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ItemFindFirstOrThrowArgs>(args?: SelectSubset<T, ItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Items that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Items
     * const items = await prisma.item.findMany()
     * 
     * // Get first 10 Items
     * const items = await prisma.item.findMany({ take: 10 })
     * 
     * // Only select the `itemId`
     * const itemWithItemIdOnly = await prisma.item.findMany({ select: { itemId: true } })
     * 
     */
    findMany<T extends ItemFindManyArgs>(args?: SelectSubset<T, ItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Item.
     * @param {ItemCreateArgs} args - Arguments to create a Item.
     * @example
     * // Create one Item
     * const Item = await prisma.item.create({
     *   data: {
     *     // ... data to create a Item
     *   }
     * })
     * 
     */
    create<T extends ItemCreateArgs>(args: SelectSubset<T, ItemCreateArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Items.
     * @param {ItemCreateManyArgs} args - Arguments to create many Items.
     * @example
     * // Create many Items
     * const item = await prisma.item.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ItemCreateManyArgs>(args?: SelectSubset<T, ItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Item.
     * @param {ItemDeleteArgs} args - Arguments to delete one Item.
     * @example
     * // Delete one Item
     * const Item = await prisma.item.delete({
     *   where: {
     *     // ... filter to delete one Item
     *   }
     * })
     * 
     */
    delete<T extends ItemDeleteArgs>(args: SelectSubset<T, ItemDeleteArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Item.
     * @param {ItemUpdateArgs} args - Arguments to update one Item.
     * @example
     * // Update one Item
     * const item = await prisma.item.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ItemUpdateArgs>(args: SelectSubset<T, ItemUpdateArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Items.
     * @param {ItemDeleteManyArgs} args - Arguments to filter Items to delete.
     * @example
     * // Delete a few Items
     * const { count } = await prisma.item.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ItemDeleteManyArgs>(args?: SelectSubset<T, ItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Items
     * const item = await prisma.item.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ItemUpdateManyArgs>(args: SelectSubset<T, ItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Item.
     * @param {ItemUpsertArgs} args - Arguments to update or create a Item.
     * @example
     * // Update or create a Item
     * const item = await prisma.item.upsert({
     *   create: {
     *     // ... data to create a Item
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Item we want to update
     *   }
     * })
     */
    upsert<T extends ItemUpsertArgs>(args: SelectSubset<T, ItemUpsertArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemCountArgs} args - Arguments to filter Items to count.
     * @example
     * // Count the number of Items
     * const count = await prisma.item.count({
     *   where: {
     *     // ... the filter for the Items we want to count
     *   }
     * })
    **/
    count<T extends ItemCountArgs>(
      args?: Subset<T, ItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ItemAggregateArgs>(args: Subset<T, ItemAggregateArgs>): Prisma.PrismaPromise<GetItemAggregateType<T>>

    /**
     * Group by Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ItemGroupByArgs['orderBy'] }
        : { orderBy?: ItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Item model
   */
  readonly fields: ItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Item.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends Item$categoryArgs<ExtArgs> = {}>(args?: Subset<T, Item$categoryArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    transactions<T extends Item$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, Item$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reservations<T extends Item$reservationsArgs<ExtArgs> = {}>(args?: Subset<T, Item$reservationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Item model
   */
  interface ItemFieldRefs {
    readonly itemId: FieldRef<"Item", 'Int'>
    readonly title: FieldRef<"Item", 'String'>
    readonly author: FieldRef<"Item", 'String'>
    readonly isbn: FieldRef<"Item", 'String'>
    readonly subject: FieldRef<"Item", 'String'>
    readonly keywords: FieldRef<"Item", 'String'>
    readonly itemType: FieldRef<"Item", 'String'>
    readonly price: FieldRef<"Item", 'Float'>
    readonly imageUrl: FieldRef<"Item", 'String'>
    readonly totalCopies: FieldRef<"Item", 'Int'>
    readonly availableCopies: FieldRef<"Item", 'Int'>
    readonly isVisible: FieldRef<"Item", 'Boolean'>
    readonly description: FieldRef<"Item", 'String'>
    readonly publicationYear: FieldRef<"Item", 'Int'>
    readonly publisher: FieldRef<"Item", 'String'>
    readonly language: FieldRef<"Item", 'String'>
    readonly location: FieldRef<"Item", 'String'>
    readonly createdAt: FieldRef<"Item", 'DateTime'>
    readonly updatedAt: FieldRef<"Item", 'DateTime'>
    readonly categoryId: FieldRef<"Item", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Item findUnique
   */
  export type ItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item findUniqueOrThrow
   */
  export type ItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item findFirst
   */
  export type ItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Items.
     */
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item findFirstOrThrow
   */
  export type ItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Item to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Items.
     */
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item findMany
   */
  export type ItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter, which Items to fetch.
     */
    where?: ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Items to fetch.
     */
    orderBy?: ItemOrderByWithRelationInput | ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Items.
     */
    cursor?: ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Items.
     */
    skip?: number
    distinct?: ItemScalarFieldEnum | ItemScalarFieldEnum[]
  }

  /**
   * Item create
   */
  export type ItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * The data needed to create a Item.
     */
    data: XOR<ItemCreateInput, ItemUncheckedCreateInput>
  }

  /**
   * Item createMany
   */
  export type ItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Items.
     */
    data: ItemCreateManyInput | ItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Item update
   */
  export type ItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * The data needed to update a Item.
     */
    data: XOR<ItemUpdateInput, ItemUncheckedUpdateInput>
    /**
     * Choose, which Item to update.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item updateMany
   */
  export type ItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Items.
     */
    data: XOR<ItemUpdateManyMutationInput, ItemUncheckedUpdateManyInput>
    /**
     * Filter which Items to update
     */
    where?: ItemWhereInput
    /**
     * Limit how many Items to update.
     */
    limit?: number
  }

  /**
   * Item upsert
   */
  export type ItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * The filter to search for the Item to update in case it exists.
     */
    where: ItemWhereUniqueInput
    /**
     * In case the Item found by the `where` argument doesn't exist, create a new Item with this data.
     */
    create: XOR<ItemCreateInput, ItemUncheckedCreateInput>
    /**
     * In case the Item was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ItemUpdateInput, ItemUncheckedUpdateInput>
  }

  /**
   * Item delete
   */
  export type ItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
    /**
     * Filter which Item to delete.
     */
    where: ItemWhereUniqueInput
  }

  /**
   * Item deleteMany
   */
  export type ItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Items to delete
     */
    where?: ItemWhereInput
    /**
     * Limit how many Items to delete.
     */
    limit?: number
  }

  /**
   * Item.category
   */
  export type Item$categoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    where?: CategoryWhereInput
  }

  /**
   * Item.transactions
   */
  export type Item$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    cursor?: TransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Item.reservations
   */
  export type Item$reservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    where?: ReservationWhereInput
    orderBy?: ReservationOrderByWithRelationInput | ReservationOrderByWithRelationInput[]
    cursor?: ReservationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReservationScalarFieldEnum | ReservationScalarFieldEnum[]
  }

  /**
   * Item without action
   */
  export type ItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Item
     */
    select?: ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Item
     */
    omit?: ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemInclude<ExtArgs> | null
  }


  /**
   * Model Transaction
   */

  export type AggregateTransaction = {
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  export type TransactionAvgAggregateOutputType = {
    transactionId: number | null
    finePaid: number | null
    itemId: number | null
    patronId: number | null
    processedById: number | null
  }

  export type TransactionSumAggregateOutputType = {
    transactionId: number | null
    finePaid: number | null
    itemId: number | null
    patronId: number | null
    processedById: number | null
  }

  export type TransactionMinAggregateOutputType = {
    transactionId: number | null
    borrowedAt: Date | null
    returnedAt: Date | null
    dueDate: Date | null
    isReturned: boolean | null
    finePaid: number | null
    notes: string | null
    itemId: number | null
    patronId: number | null
    processedById: number | null
  }

  export type TransactionMaxAggregateOutputType = {
    transactionId: number | null
    borrowedAt: Date | null
    returnedAt: Date | null
    dueDate: Date | null
    isReturned: boolean | null
    finePaid: number | null
    notes: string | null
    itemId: number | null
    patronId: number | null
    processedById: number | null
  }

  export type TransactionCountAggregateOutputType = {
    transactionId: number
    borrowedAt: number
    returnedAt: number
    dueDate: number
    isReturned: number
    finePaid: number
    notes: number
    itemId: number
    patronId: number
    processedById: number
    _all: number
  }


  export type TransactionAvgAggregateInputType = {
    transactionId?: true
    finePaid?: true
    itemId?: true
    patronId?: true
    processedById?: true
  }

  export type TransactionSumAggregateInputType = {
    transactionId?: true
    finePaid?: true
    itemId?: true
    patronId?: true
    processedById?: true
  }

  export type TransactionMinAggregateInputType = {
    transactionId?: true
    borrowedAt?: true
    returnedAt?: true
    dueDate?: true
    isReturned?: true
    finePaid?: true
    notes?: true
    itemId?: true
    patronId?: true
    processedById?: true
  }

  export type TransactionMaxAggregateInputType = {
    transactionId?: true
    borrowedAt?: true
    returnedAt?: true
    dueDate?: true
    isReturned?: true
    finePaid?: true
    notes?: true
    itemId?: true
    patronId?: true
    processedById?: true
  }

  export type TransactionCountAggregateInputType = {
    transactionId?: true
    borrowedAt?: true
    returnedAt?: true
    dueDate?: true
    isReturned?: true
    finePaid?: true
    notes?: true
    itemId?: true
    patronId?: true
    processedById?: true
    _all?: true
  }

  export type TransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transaction to aggregate.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Transactions
    **/
    _count?: true | TransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransactionMaxAggregateInputType
  }

  export type GetTransactionAggregateType<T extends TransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaction[P]>
      : GetScalarType<T[P], AggregateTransaction[P]>
  }




  export type TransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransactionWhereInput
    orderBy?: TransactionOrderByWithAggregationInput | TransactionOrderByWithAggregationInput[]
    by: TransactionScalarFieldEnum[] | TransactionScalarFieldEnum
    having?: TransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransactionCountAggregateInputType | true
    _avg?: TransactionAvgAggregateInputType
    _sum?: TransactionSumAggregateInputType
    _min?: TransactionMinAggregateInputType
    _max?: TransactionMaxAggregateInputType
  }

  export type TransactionGroupByOutputType = {
    transactionId: number
    borrowedAt: Date
    returnedAt: Date | null
    dueDate: Date
    isReturned: boolean
    finePaid: number | null
    notes: string | null
    itemId: number
    patronId: number
    processedById: number | null
    _count: TransactionCountAggregateOutputType | null
    _avg: TransactionAvgAggregateOutputType | null
    _sum: TransactionSumAggregateOutputType | null
    _min: TransactionMinAggregateOutputType | null
    _max: TransactionMaxAggregateOutputType | null
  }

  type GetTransactionGroupByPayload<T extends TransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransactionGroupByOutputType[P]>
            : GetScalarType<T[P], TransactionGroupByOutputType[P]>
        }
      >
    >


  export type TransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    transactionId?: boolean
    borrowedAt?: boolean
    returnedAt?: boolean
    dueDate?: boolean
    isReturned?: boolean
    finePaid?: boolean
    notes?: boolean
    itemId?: boolean
    patronId?: boolean
    processedById?: boolean
    item?: boolean | ItemDefaultArgs<ExtArgs>
    patron?: boolean | PatronDefaultArgs<ExtArgs>
    processedBy?: boolean | Transaction$processedByArgs<ExtArgs>
    fines?: boolean | Transaction$finesArgs<ExtArgs>
    _count?: boolean | TransactionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaction"]>



  export type TransactionSelectScalar = {
    transactionId?: boolean
    borrowedAt?: boolean
    returnedAt?: boolean
    dueDate?: boolean
    isReturned?: boolean
    finePaid?: boolean
    notes?: boolean
    itemId?: boolean
    patronId?: boolean
    processedById?: boolean
  }

  export type TransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"transactionId" | "borrowedAt" | "returnedAt" | "dueDate" | "isReturned" | "finePaid" | "notes" | "itemId" | "patronId" | "processedById", ExtArgs["result"]["transaction"]>
  export type TransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    item?: boolean | ItemDefaultArgs<ExtArgs>
    patron?: boolean | PatronDefaultArgs<ExtArgs>
    processedBy?: boolean | Transaction$processedByArgs<ExtArgs>
    fines?: boolean | Transaction$finesArgs<ExtArgs>
    _count?: boolean | TransactionCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $TransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Transaction"
    objects: {
      item: Prisma.$ItemPayload<ExtArgs>
      patron: Prisma.$PatronPayload<ExtArgs>
      processedBy: Prisma.$LibrarianPayload<ExtArgs> | null
      fines: Prisma.$FinePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      transactionId: number
      borrowedAt: Date
      returnedAt: Date | null
      dueDate: Date
      isReturned: boolean
      finePaid: number | null
      notes: string | null
      itemId: number
      patronId: number
      processedById: number | null
    }, ExtArgs["result"]["transaction"]>
    composites: {}
  }

  type TransactionGetPayload<S extends boolean | null | undefined | TransactionDefaultArgs> = $Result.GetResult<Prisma.$TransactionPayload, S>

  type TransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransactionCountAggregateInputType | true
    }

  export interface TransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Transaction'], meta: { name: 'Transaction' } }
    /**
     * Find zero or one Transaction that matches the filter.
     * @param {TransactionFindUniqueArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransactionFindUniqueArgs>(args: SelectSubset<T, TransactionFindUniqueArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TransactionFindUniqueOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, TransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransactionFindFirstArgs>(args?: SelectSubset<T, TransactionFindFirstArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindFirstOrThrowArgs} args - Arguments to find a Transaction
     * @example
     * // Get one Transaction
     * const transaction = await prisma.transaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, TransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transactions
     * const transactions = await prisma.transaction.findMany()
     * 
     * // Get first 10 Transactions
     * const transactions = await prisma.transaction.findMany({ take: 10 })
     * 
     * // Only select the `transactionId`
     * const transactionWithTransactionIdOnly = await prisma.transaction.findMany({ select: { transactionId: true } })
     * 
     */
    findMany<T extends TransactionFindManyArgs>(args?: SelectSubset<T, TransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaction.
     * @param {TransactionCreateArgs} args - Arguments to create a Transaction.
     * @example
     * // Create one Transaction
     * const Transaction = await prisma.transaction.create({
     *   data: {
     *     // ... data to create a Transaction
     *   }
     * })
     * 
     */
    create<T extends TransactionCreateArgs>(args: SelectSubset<T, TransactionCreateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transactions.
     * @param {TransactionCreateManyArgs} args - Arguments to create many Transactions.
     * @example
     * // Create many Transactions
     * const transaction = await prisma.transaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransactionCreateManyArgs>(args?: SelectSubset<T, TransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Transaction.
     * @param {TransactionDeleteArgs} args - Arguments to delete one Transaction.
     * @example
     * // Delete one Transaction
     * const Transaction = await prisma.transaction.delete({
     *   where: {
     *     // ... filter to delete one Transaction
     *   }
     * })
     * 
     */
    delete<T extends TransactionDeleteArgs>(args: SelectSubset<T, TransactionDeleteArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaction.
     * @param {TransactionUpdateArgs} args - Arguments to update one Transaction.
     * @example
     * // Update one Transaction
     * const transaction = await prisma.transaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransactionUpdateArgs>(args: SelectSubset<T, TransactionUpdateArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transactions.
     * @param {TransactionDeleteManyArgs} args - Arguments to filter Transactions to delete.
     * @example
     * // Delete a few Transactions
     * const { count } = await prisma.transaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransactionDeleteManyArgs>(args?: SelectSubset<T, TransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transactions
     * const transaction = await prisma.transaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransactionUpdateManyArgs>(args: SelectSubset<T, TransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Transaction.
     * @param {TransactionUpsertArgs} args - Arguments to update or create a Transaction.
     * @example
     * // Update or create a Transaction
     * const transaction = await prisma.transaction.upsert({
     *   create: {
     *     // ... data to create a Transaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaction we want to update
     *   }
     * })
     */
    upsert<T extends TransactionUpsertArgs>(args: SelectSubset<T, TransactionUpsertArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionCountArgs} args - Arguments to filter Transactions to count.
     * @example
     * // Count the number of Transactions
     * const count = await prisma.transaction.count({
     *   where: {
     *     // ... the filter for the Transactions we want to count
     *   }
     * })
    **/
    count<T extends TransactionCountArgs>(
      args?: Subset<T, TransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransactionAggregateArgs>(args: Subset<T, TransactionAggregateArgs>): Prisma.PrismaPromise<GetTransactionAggregateType<T>>

    /**
     * Group by Transaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransactionGroupByArgs['orderBy'] }
        : { orderBy?: TransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Transaction model
   */
  readonly fields: TransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Transaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    item<T extends ItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ItemDefaultArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    patron<T extends PatronDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatronDefaultArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    processedBy<T extends Transaction$processedByArgs<ExtArgs> = {}>(args?: Subset<T, Transaction$processedByArgs<ExtArgs>>): Prisma__LibrarianClient<$Result.GetResult<Prisma.$LibrarianPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    fines<T extends Transaction$finesArgs<ExtArgs> = {}>(args?: Subset<T, Transaction$finesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Transaction model
   */
  interface TransactionFieldRefs {
    readonly transactionId: FieldRef<"Transaction", 'Int'>
    readonly borrowedAt: FieldRef<"Transaction", 'DateTime'>
    readonly returnedAt: FieldRef<"Transaction", 'DateTime'>
    readonly dueDate: FieldRef<"Transaction", 'DateTime'>
    readonly isReturned: FieldRef<"Transaction", 'Boolean'>
    readonly finePaid: FieldRef<"Transaction", 'Float'>
    readonly notes: FieldRef<"Transaction", 'String'>
    readonly itemId: FieldRef<"Transaction", 'Int'>
    readonly patronId: FieldRef<"Transaction", 'Int'>
    readonly processedById: FieldRef<"Transaction", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Transaction findUnique
   */
  export type TransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findUniqueOrThrow
   */
  export type TransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction findFirst
   */
  export type TransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findFirstOrThrow
   */
  export type TransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transaction to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Transactions.
     */
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction findMany
   */
  export type TransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter, which Transactions to fetch.
     */
    where?: TransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Transactions to fetch.
     */
    orderBy?: TransactionOrderByWithRelationInput | TransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Transactions.
     */
    cursor?: TransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Transactions.
     */
    skip?: number
    distinct?: TransactionScalarFieldEnum | TransactionScalarFieldEnum[]
  }

  /**
   * Transaction create
   */
  export type TransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a Transaction.
     */
    data: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
  }

  /**
   * Transaction createMany
   */
  export type TransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Transactions.
     */
    data: TransactionCreateManyInput | TransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Transaction update
   */
  export type TransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a Transaction.
     */
    data: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
    /**
     * Choose, which Transaction to update.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction updateMany
   */
  export type TransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Transactions.
     */
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyInput>
    /**
     * Filter which Transactions to update
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to update.
     */
    limit?: number
  }

  /**
   * Transaction upsert
   */
  export type TransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the Transaction to update in case it exists.
     */
    where: TransactionWhereUniqueInput
    /**
     * In case the Transaction found by the `where` argument doesn't exist, create a new Transaction with this data.
     */
    create: XOR<TransactionCreateInput, TransactionUncheckedCreateInput>
    /**
     * In case the Transaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransactionUpdateInput, TransactionUncheckedUpdateInput>
  }

  /**
   * Transaction delete
   */
  export type TransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    /**
     * Filter which Transaction to delete.
     */
    where: TransactionWhereUniqueInput
  }

  /**
   * Transaction deleteMany
   */
  export type TransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Transactions to delete
     */
    where?: TransactionWhereInput
    /**
     * Limit how many Transactions to delete.
     */
    limit?: number
  }

  /**
   * Transaction.processedBy
   */
  export type Transaction$processedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Librarian
     */
    select?: LibrarianSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Librarian
     */
    omit?: LibrarianOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarianInclude<ExtArgs> | null
    where?: LibrarianWhereInput
  }

  /**
   * Transaction.fines
   */
  export type Transaction$finesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    where?: FineWhereInput
    orderBy?: FineOrderByWithRelationInput | FineOrderByWithRelationInput[]
    cursor?: FineWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FineScalarFieldEnum | FineScalarFieldEnum[]
  }

  /**
   * Transaction without action
   */
  export type TransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
  }


  /**
   * Model Reservation
   */

  export type AggregateReservation = {
    _count: ReservationCountAggregateOutputType | null
    _avg: ReservationAvgAggregateOutputType | null
    _sum: ReservationSumAggregateOutputType | null
    _min: ReservationMinAggregateOutputType | null
    _max: ReservationMaxAggregateOutputType | null
  }

  export type ReservationAvgAggregateOutputType = {
    reservationId: number | null
    itemId: number | null
    patronId: number | null
  }

  export type ReservationSumAggregateOutputType = {
    reservationId: number | null
    itemId: number | null
    patronId: number | null
  }

  export type ReservationMinAggregateOutputType = {
    reservationId: number | null
    reservedAt: Date | null
    expiresAt: Date | null
    isActive: boolean | null
    itemId: number | null
    patronId: number | null
  }

  export type ReservationMaxAggregateOutputType = {
    reservationId: number | null
    reservedAt: Date | null
    expiresAt: Date | null
    isActive: boolean | null
    itemId: number | null
    patronId: number | null
  }

  export type ReservationCountAggregateOutputType = {
    reservationId: number
    reservedAt: number
    expiresAt: number
    isActive: number
    itemId: number
    patronId: number
    _all: number
  }


  export type ReservationAvgAggregateInputType = {
    reservationId?: true
    itemId?: true
    patronId?: true
  }

  export type ReservationSumAggregateInputType = {
    reservationId?: true
    itemId?: true
    patronId?: true
  }

  export type ReservationMinAggregateInputType = {
    reservationId?: true
    reservedAt?: true
    expiresAt?: true
    isActive?: true
    itemId?: true
    patronId?: true
  }

  export type ReservationMaxAggregateInputType = {
    reservationId?: true
    reservedAt?: true
    expiresAt?: true
    isActive?: true
    itemId?: true
    patronId?: true
  }

  export type ReservationCountAggregateInputType = {
    reservationId?: true
    reservedAt?: true
    expiresAt?: true
    isActive?: true
    itemId?: true
    patronId?: true
    _all?: true
  }

  export type ReservationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reservation to aggregate.
     */
    where?: ReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reservations to fetch.
     */
    orderBy?: ReservationOrderByWithRelationInput | ReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reservations
    **/
    _count?: true | ReservationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReservationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReservationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReservationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReservationMaxAggregateInputType
  }

  export type GetReservationAggregateType<T extends ReservationAggregateArgs> = {
        [P in keyof T & keyof AggregateReservation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReservation[P]>
      : GetScalarType<T[P], AggregateReservation[P]>
  }




  export type ReservationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReservationWhereInput
    orderBy?: ReservationOrderByWithAggregationInput | ReservationOrderByWithAggregationInput[]
    by: ReservationScalarFieldEnum[] | ReservationScalarFieldEnum
    having?: ReservationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReservationCountAggregateInputType | true
    _avg?: ReservationAvgAggregateInputType
    _sum?: ReservationSumAggregateInputType
    _min?: ReservationMinAggregateInputType
    _max?: ReservationMaxAggregateInputType
  }

  export type ReservationGroupByOutputType = {
    reservationId: number
    reservedAt: Date
    expiresAt: Date
    isActive: boolean
    itemId: number
    patronId: number
    _count: ReservationCountAggregateOutputType | null
    _avg: ReservationAvgAggregateOutputType | null
    _sum: ReservationSumAggregateOutputType | null
    _min: ReservationMinAggregateOutputType | null
    _max: ReservationMaxAggregateOutputType | null
  }

  type GetReservationGroupByPayload<T extends ReservationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReservationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReservationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReservationGroupByOutputType[P]>
            : GetScalarType<T[P], ReservationGroupByOutputType[P]>
        }
      >
    >


  export type ReservationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    reservationId?: boolean
    reservedAt?: boolean
    expiresAt?: boolean
    isActive?: boolean
    itemId?: boolean
    patronId?: boolean
    item?: boolean | ItemDefaultArgs<ExtArgs>
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reservation"]>



  export type ReservationSelectScalar = {
    reservationId?: boolean
    reservedAt?: boolean
    expiresAt?: boolean
    isActive?: boolean
    itemId?: boolean
    patronId?: boolean
  }

  export type ReservationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"reservationId" | "reservedAt" | "expiresAt" | "isActive" | "itemId" | "patronId", ExtArgs["result"]["reservation"]>
  export type ReservationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    item?: boolean | ItemDefaultArgs<ExtArgs>
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }

  export type $ReservationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Reservation"
    objects: {
      item: Prisma.$ItemPayload<ExtArgs>
      patron: Prisma.$PatronPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      reservationId: number
      reservedAt: Date
      expiresAt: Date
      isActive: boolean
      itemId: number
      patronId: number
    }, ExtArgs["result"]["reservation"]>
    composites: {}
  }

  type ReservationGetPayload<S extends boolean | null | undefined | ReservationDefaultArgs> = $Result.GetResult<Prisma.$ReservationPayload, S>

  type ReservationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReservationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReservationCountAggregateInputType | true
    }

  export interface ReservationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Reservation'], meta: { name: 'Reservation' } }
    /**
     * Find zero or one Reservation that matches the filter.
     * @param {ReservationFindUniqueArgs} args - Arguments to find a Reservation
     * @example
     * // Get one Reservation
     * const reservation = await prisma.reservation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReservationFindUniqueArgs>(args: SelectSubset<T, ReservationFindUniqueArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Reservation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReservationFindUniqueOrThrowArgs} args - Arguments to find a Reservation
     * @example
     * // Get one Reservation
     * const reservation = await prisma.reservation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReservationFindUniqueOrThrowArgs>(args: SelectSubset<T, ReservationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reservation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReservationFindFirstArgs} args - Arguments to find a Reservation
     * @example
     * // Get one Reservation
     * const reservation = await prisma.reservation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReservationFindFirstArgs>(args?: SelectSubset<T, ReservationFindFirstArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reservation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReservationFindFirstOrThrowArgs} args - Arguments to find a Reservation
     * @example
     * // Get one Reservation
     * const reservation = await prisma.reservation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReservationFindFirstOrThrowArgs>(args?: SelectSubset<T, ReservationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reservations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReservationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reservations
     * const reservations = await prisma.reservation.findMany()
     * 
     * // Get first 10 Reservations
     * const reservations = await prisma.reservation.findMany({ take: 10 })
     * 
     * // Only select the `reservationId`
     * const reservationWithReservationIdOnly = await prisma.reservation.findMany({ select: { reservationId: true } })
     * 
     */
    findMany<T extends ReservationFindManyArgs>(args?: SelectSubset<T, ReservationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Reservation.
     * @param {ReservationCreateArgs} args - Arguments to create a Reservation.
     * @example
     * // Create one Reservation
     * const Reservation = await prisma.reservation.create({
     *   data: {
     *     // ... data to create a Reservation
     *   }
     * })
     * 
     */
    create<T extends ReservationCreateArgs>(args: SelectSubset<T, ReservationCreateArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reservations.
     * @param {ReservationCreateManyArgs} args - Arguments to create many Reservations.
     * @example
     * // Create many Reservations
     * const reservation = await prisma.reservation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReservationCreateManyArgs>(args?: SelectSubset<T, ReservationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Reservation.
     * @param {ReservationDeleteArgs} args - Arguments to delete one Reservation.
     * @example
     * // Delete one Reservation
     * const Reservation = await prisma.reservation.delete({
     *   where: {
     *     // ... filter to delete one Reservation
     *   }
     * })
     * 
     */
    delete<T extends ReservationDeleteArgs>(args: SelectSubset<T, ReservationDeleteArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Reservation.
     * @param {ReservationUpdateArgs} args - Arguments to update one Reservation.
     * @example
     * // Update one Reservation
     * const reservation = await prisma.reservation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReservationUpdateArgs>(args: SelectSubset<T, ReservationUpdateArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reservations.
     * @param {ReservationDeleteManyArgs} args - Arguments to filter Reservations to delete.
     * @example
     * // Delete a few Reservations
     * const { count } = await prisma.reservation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReservationDeleteManyArgs>(args?: SelectSubset<T, ReservationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReservationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reservations
     * const reservation = await prisma.reservation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReservationUpdateManyArgs>(args: SelectSubset<T, ReservationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Reservation.
     * @param {ReservationUpsertArgs} args - Arguments to update or create a Reservation.
     * @example
     * // Update or create a Reservation
     * const reservation = await prisma.reservation.upsert({
     *   create: {
     *     // ... data to create a Reservation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reservation we want to update
     *   }
     * })
     */
    upsert<T extends ReservationUpsertArgs>(args: SelectSubset<T, ReservationUpsertArgs<ExtArgs>>): Prisma__ReservationClient<$Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReservationCountArgs} args - Arguments to filter Reservations to count.
     * @example
     * // Count the number of Reservations
     * const count = await prisma.reservation.count({
     *   where: {
     *     // ... the filter for the Reservations we want to count
     *   }
     * })
    **/
    count<T extends ReservationCountArgs>(
      args?: Subset<T, ReservationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReservationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reservation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReservationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReservationAggregateArgs>(args: Subset<T, ReservationAggregateArgs>): Prisma.PrismaPromise<GetReservationAggregateType<T>>

    /**
     * Group by Reservation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReservationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReservationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReservationGroupByArgs['orderBy'] }
        : { orderBy?: ReservationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReservationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReservationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Reservation model
   */
  readonly fields: ReservationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Reservation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReservationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    item<T extends ItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ItemDefaultArgs<ExtArgs>>): Prisma__ItemClient<$Result.GetResult<Prisma.$ItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    patron<T extends PatronDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatronDefaultArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Reservation model
   */
  interface ReservationFieldRefs {
    readonly reservationId: FieldRef<"Reservation", 'Int'>
    readonly reservedAt: FieldRef<"Reservation", 'DateTime'>
    readonly expiresAt: FieldRef<"Reservation", 'DateTime'>
    readonly isActive: FieldRef<"Reservation", 'Boolean'>
    readonly itemId: FieldRef<"Reservation", 'Int'>
    readonly patronId: FieldRef<"Reservation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Reservation findUnique
   */
  export type ReservationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * Filter, which Reservation to fetch.
     */
    where: ReservationWhereUniqueInput
  }

  /**
   * Reservation findUniqueOrThrow
   */
  export type ReservationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * Filter, which Reservation to fetch.
     */
    where: ReservationWhereUniqueInput
  }

  /**
   * Reservation findFirst
   */
  export type ReservationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * Filter, which Reservation to fetch.
     */
    where?: ReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reservations to fetch.
     */
    orderBy?: ReservationOrderByWithRelationInput | ReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reservations.
     */
    cursor?: ReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reservations.
     */
    distinct?: ReservationScalarFieldEnum | ReservationScalarFieldEnum[]
  }

  /**
   * Reservation findFirstOrThrow
   */
  export type ReservationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * Filter, which Reservation to fetch.
     */
    where?: ReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reservations to fetch.
     */
    orderBy?: ReservationOrderByWithRelationInput | ReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reservations.
     */
    cursor?: ReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reservations.
     */
    distinct?: ReservationScalarFieldEnum | ReservationScalarFieldEnum[]
  }

  /**
   * Reservation findMany
   */
  export type ReservationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * Filter, which Reservations to fetch.
     */
    where?: ReservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reservations to fetch.
     */
    orderBy?: ReservationOrderByWithRelationInput | ReservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reservations.
     */
    cursor?: ReservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reservations.
     */
    skip?: number
    distinct?: ReservationScalarFieldEnum | ReservationScalarFieldEnum[]
  }

  /**
   * Reservation create
   */
  export type ReservationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * The data needed to create a Reservation.
     */
    data: XOR<ReservationCreateInput, ReservationUncheckedCreateInput>
  }

  /**
   * Reservation createMany
   */
  export type ReservationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reservations.
     */
    data: ReservationCreateManyInput | ReservationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Reservation update
   */
  export type ReservationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * The data needed to update a Reservation.
     */
    data: XOR<ReservationUpdateInput, ReservationUncheckedUpdateInput>
    /**
     * Choose, which Reservation to update.
     */
    where: ReservationWhereUniqueInput
  }

  /**
   * Reservation updateMany
   */
  export type ReservationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reservations.
     */
    data: XOR<ReservationUpdateManyMutationInput, ReservationUncheckedUpdateManyInput>
    /**
     * Filter which Reservations to update
     */
    where?: ReservationWhereInput
    /**
     * Limit how many Reservations to update.
     */
    limit?: number
  }

  /**
   * Reservation upsert
   */
  export type ReservationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * The filter to search for the Reservation to update in case it exists.
     */
    where: ReservationWhereUniqueInput
    /**
     * In case the Reservation found by the `where` argument doesn't exist, create a new Reservation with this data.
     */
    create: XOR<ReservationCreateInput, ReservationUncheckedCreateInput>
    /**
     * In case the Reservation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReservationUpdateInput, ReservationUncheckedUpdateInput>
  }

  /**
   * Reservation delete
   */
  export type ReservationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
    /**
     * Filter which Reservation to delete.
     */
    where: ReservationWhereUniqueInput
  }

  /**
   * Reservation deleteMany
   */
  export type ReservationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reservations to delete
     */
    where?: ReservationWhereInput
    /**
     * Limit how many Reservations to delete.
     */
    limit?: number
  }

  /**
   * Reservation without action
   */
  export type ReservationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reservation
     */
    select?: ReservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reservation
     */
    omit?: ReservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReservationInclude<ExtArgs> | null
  }


  /**
   * Model Fine
   */

  export type AggregateFine = {
    _count: FineCountAggregateOutputType | null
    _avg: FineAvgAggregateOutputType | null
    _sum: FineSumAggregateOutputType | null
    _min: FineMinAggregateOutputType | null
    _max: FineMaxAggregateOutputType | null
  }

  export type FineAvgAggregateOutputType = {
    fineId: number | null
    amount: number | null
    patronId: number | null
    transactionId: number | null
  }

  export type FineSumAggregateOutputType = {
    fineId: number | null
    amount: number | null
    patronId: number | null
    transactionId: number | null
  }

  export type FineMinAggregateOutputType = {
    fineId: number | null
    amount: number | null
    reason: string | null
    isPaid: boolean | null
    paidAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    patronId: number | null
    transactionId: number | null
  }

  export type FineMaxAggregateOutputType = {
    fineId: number | null
    amount: number | null
    reason: string | null
    isPaid: boolean | null
    paidAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    patronId: number | null
    transactionId: number | null
  }

  export type FineCountAggregateOutputType = {
    fineId: number
    amount: number
    reason: number
    isPaid: number
    paidAt: number
    createdAt: number
    updatedAt: number
    patronId: number
    transactionId: number
    _all: number
  }


  export type FineAvgAggregateInputType = {
    fineId?: true
    amount?: true
    patronId?: true
    transactionId?: true
  }

  export type FineSumAggregateInputType = {
    fineId?: true
    amount?: true
    patronId?: true
    transactionId?: true
  }

  export type FineMinAggregateInputType = {
    fineId?: true
    amount?: true
    reason?: true
    isPaid?: true
    paidAt?: true
    createdAt?: true
    updatedAt?: true
    patronId?: true
    transactionId?: true
  }

  export type FineMaxAggregateInputType = {
    fineId?: true
    amount?: true
    reason?: true
    isPaid?: true
    paidAt?: true
    createdAt?: true
    updatedAt?: true
    patronId?: true
    transactionId?: true
  }

  export type FineCountAggregateInputType = {
    fineId?: true
    amount?: true
    reason?: true
    isPaid?: true
    paidAt?: true
    createdAt?: true
    updatedAt?: true
    patronId?: true
    transactionId?: true
    _all?: true
  }

  export type FineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fine to aggregate.
     */
    where?: FineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fines to fetch.
     */
    orderBy?: FineOrderByWithRelationInput | FineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fines
    **/
    _count?: true | FineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FineAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FineSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FineMaxAggregateInputType
  }

  export type GetFineAggregateType<T extends FineAggregateArgs> = {
        [P in keyof T & keyof AggregateFine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFine[P]>
      : GetScalarType<T[P], AggregateFine[P]>
  }




  export type FineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FineWhereInput
    orderBy?: FineOrderByWithAggregationInput | FineOrderByWithAggregationInput[]
    by: FineScalarFieldEnum[] | FineScalarFieldEnum
    having?: FineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FineCountAggregateInputType | true
    _avg?: FineAvgAggregateInputType
    _sum?: FineSumAggregateInputType
    _min?: FineMinAggregateInputType
    _max?: FineMaxAggregateInputType
  }

  export type FineGroupByOutputType = {
    fineId: number
    amount: number
    reason: string
    isPaid: boolean
    paidAt: Date | null
    createdAt: Date
    updatedAt: Date
    patronId: number
    transactionId: number | null
    _count: FineCountAggregateOutputType | null
    _avg: FineAvgAggregateOutputType | null
    _sum: FineSumAggregateOutputType | null
    _min: FineMinAggregateOutputType | null
    _max: FineMaxAggregateOutputType | null
  }

  type GetFineGroupByPayload<T extends FineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FineGroupByOutputType[P]>
            : GetScalarType<T[P], FineGroupByOutputType[P]>
        }
      >
    >


  export type FineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    fineId?: boolean
    amount?: boolean
    reason?: boolean
    isPaid?: boolean
    paidAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    patronId?: boolean
    transactionId?: boolean
    patron?: boolean | PatronDefaultArgs<ExtArgs>
    transaction?: boolean | Fine$transactionArgs<ExtArgs>
  }, ExtArgs["result"]["fine"]>



  export type FineSelectScalar = {
    fineId?: boolean
    amount?: boolean
    reason?: boolean
    isPaid?: boolean
    paidAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    patronId?: boolean
    transactionId?: boolean
  }

  export type FineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"fineId" | "amount" | "reason" | "isPaid" | "paidAt" | "createdAt" | "updatedAt" | "patronId" | "transactionId", ExtArgs["result"]["fine"]>
  export type FineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    patron?: boolean | PatronDefaultArgs<ExtArgs>
    transaction?: boolean | Fine$transactionArgs<ExtArgs>
  }

  export type $FinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Fine"
    objects: {
      patron: Prisma.$PatronPayload<ExtArgs>
      transaction: Prisma.$TransactionPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      fineId: number
      amount: number
      reason: string
      isPaid: boolean
      paidAt: Date | null
      createdAt: Date
      updatedAt: Date
      patronId: number
      transactionId: number | null
    }, ExtArgs["result"]["fine"]>
    composites: {}
  }

  type FineGetPayload<S extends boolean | null | undefined | FineDefaultArgs> = $Result.GetResult<Prisma.$FinePayload, S>

  type FineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FineCountAggregateInputType | true
    }

  export interface FineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Fine'], meta: { name: 'Fine' } }
    /**
     * Find zero or one Fine that matches the filter.
     * @param {FineFindUniqueArgs} args - Arguments to find a Fine
     * @example
     * // Get one Fine
     * const fine = await prisma.fine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FineFindUniqueArgs>(args: SelectSubset<T, FineFindUniqueArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Fine that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FineFindUniqueOrThrowArgs} args - Arguments to find a Fine
     * @example
     * // Get one Fine
     * const fine = await prisma.fine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FineFindUniqueOrThrowArgs>(args: SelectSubset<T, FineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FineFindFirstArgs} args - Arguments to find a Fine
     * @example
     * // Get one Fine
     * const fine = await prisma.fine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FineFindFirstArgs>(args?: SelectSubset<T, FineFindFirstArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FineFindFirstOrThrowArgs} args - Arguments to find a Fine
     * @example
     * // Get one Fine
     * const fine = await prisma.fine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FineFindFirstOrThrowArgs>(args?: SelectSubset<T, FineFindFirstOrThrowArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Fines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fines
     * const fines = await prisma.fine.findMany()
     * 
     * // Get first 10 Fines
     * const fines = await prisma.fine.findMany({ take: 10 })
     * 
     * // Only select the `fineId`
     * const fineWithFineIdOnly = await prisma.fine.findMany({ select: { fineId: true } })
     * 
     */
    findMany<T extends FineFindManyArgs>(args?: SelectSubset<T, FineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Fine.
     * @param {FineCreateArgs} args - Arguments to create a Fine.
     * @example
     * // Create one Fine
     * const Fine = await prisma.fine.create({
     *   data: {
     *     // ... data to create a Fine
     *   }
     * })
     * 
     */
    create<T extends FineCreateArgs>(args: SelectSubset<T, FineCreateArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Fines.
     * @param {FineCreateManyArgs} args - Arguments to create many Fines.
     * @example
     * // Create many Fines
     * const fine = await prisma.fine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FineCreateManyArgs>(args?: SelectSubset<T, FineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Fine.
     * @param {FineDeleteArgs} args - Arguments to delete one Fine.
     * @example
     * // Delete one Fine
     * const Fine = await prisma.fine.delete({
     *   where: {
     *     // ... filter to delete one Fine
     *   }
     * })
     * 
     */
    delete<T extends FineDeleteArgs>(args: SelectSubset<T, FineDeleteArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Fine.
     * @param {FineUpdateArgs} args - Arguments to update one Fine.
     * @example
     * // Update one Fine
     * const fine = await prisma.fine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FineUpdateArgs>(args: SelectSubset<T, FineUpdateArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Fines.
     * @param {FineDeleteManyArgs} args - Arguments to filter Fines to delete.
     * @example
     * // Delete a few Fines
     * const { count } = await prisma.fine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FineDeleteManyArgs>(args?: SelectSubset<T, FineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fines
     * const fine = await prisma.fine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FineUpdateManyArgs>(args: SelectSubset<T, FineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Fine.
     * @param {FineUpsertArgs} args - Arguments to update or create a Fine.
     * @example
     * // Update or create a Fine
     * const fine = await prisma.fine.upsert({
     *   create: {
     *     // ... data to create a Fine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Fine we want to update
     *   }
     * })
     */
    upsert<T extends FineUpsertArgs>(args: SelectSubset<T, FineUpsertArgs<ExtArgs>>): Prisma__FineClient<$Result.GetResult<Prisma.$FinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Fines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FineCountArgs} args - Arguments to filter Fines to count.
     * @example
     * // Count the number of Fines
     * const count = await prisma.fine.count({
     *   where: {
     *     // ... the filter for the Fines we want to count
     *   }
     * })
    **/
    count<T extends FineCountArgs>(
      args?: Subset<T, FineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Fine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FineAggregateArgs>(args: Subset<T, FineAggregateArgs>): Prisma.PrismaPromise<GetFineAggregateType<T>>

    /**
     * Group by Fine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FineGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FineGroupByArgs['orderBy'] }
        : { orderBy?: FineGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Fine model
   */
  readonly fields: FineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Fine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    patron<T extends PatronDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatronDefaultArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    transaction<T extends Fine$transactionArgs<ExtArgs> = {}>(args?: Subset<T, Fine$transactionArgs<ExtArgs>>): Prisma__TransactionClient<$Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Fine model
   */
  interface FineFieldRefs {
    readonly fineId: FieldRef<"Fine", 'Int'>
    readonly amount: FieldRef<"Fine", 'Float'>
    readonly reason: FieldRef<"Fine", 'String'>
    readonly isPaid: FieldRef<"Fine", 'Boolean'>
    readonly paidAt: FieldRef<"Fine", 'DateTime'>
    readonly createdAt: FieldRef<"Fine", 'DateTime'>
    readonly updatedAt: FieldRef<"Fine", 'DateTime'>
    readonly patronId: FieldRef<"Fine", 'Int'>
    readonly transactionId: FieldRef<"Fine", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Fine findUnique
   */
  export type FineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * Filter, which Fine to fetch.
     */
    where: FineWhereUniqueInput
  }

  /**
   * Fine findUniqueOrThrow
   */
  export type FineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * Filter, which Fine to fetch.
     */
    where: FineWhereUniqueInput
  }

  /**
   * Fine findFirst
   */
  export type FineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * Filter, which Fine to fetch.
     */
    where?: FineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fines to fetch.
     */
    orderBy?: FineOrderByWithRelationInput | FineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fines.
     */
    cursor?: FineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fines.
     */
    distinct?: FineScalarFieldEnum | FineScalarFieldEnum[]
  }

  /**
   * Fine findFirstOrThrow
   */
  export type FineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * Filter, which Fine to fetch.
     */
    where?: FineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fines to fetch.
     */
    orderBy?: FineOrderByWithRelationInput | FineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fines.
     */
    cursor?: FineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fines.
     */
    distinct?: FineScalarFieldEnum | FineScalarFieldEnum[]
  }

  /**
   * Fine findMany
   */
  export type FineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * Filter, which Fines to fetch.
     */
    where?: FineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fines to fetch.
     */
    orderBy?: FineOrderByWithRelationInput | FineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fines.
     */
    cursor?: FineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fines.
     */
    skip?: number
    distinct?: FineScalarFieldEnum | FineScalarFieldEnum[]
  }

  /**
   * Fine create
   */
  export type FineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * The data needed to create a Fine.
     */
    data: XOR<FineCreateInput, FineUncheckedCreateInput>
  }

  /**
   * Fine createMany
   */
  export type FineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fines.
     */
    data: FineCreateManyInput | FineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fine update
   */
  export type FineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * The data needed to update a Fine.
     */
    data: XOR<FineUpdateInput, FineUncheckedUpdateInput>
    /**
     * Choose, which Fine to update.
     */
    where: FineWhereUniqueInput
  }

  /**
   * Fine updateMany
   */
  export type FineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fines.
     */
    data: XOR<FineUpdateManyMutationInput, FineUncheckedUpdateManyInput>
    /**
     * Filter which Fines to update
     */
    where?: FineWhereInput
    /**
     * Limit how many Fines to update.
     */
    limit?: number
  }

  /**
   * Fine upsert
   */
  export type FineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * The filter to search for the Fine to update in case it exists.
     */
    where: FineWhereUniqueInput
    /**
     * In case the Fine found by the `where` argument doesn't exist, create a new Fine with this data.
     */
    create: XOR<FineCreateInput, FineUncheckedCreateInput>
    /**
     * In case the Fine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FineUpdateInput, FineUncheckedUpdateInput>
  }

  /**
   * Fine delete
   */
  export type FineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
    /**
     * Filter which Fine to delete.
     */
    where: FineWhereUniqueInput
  }

  /**
   * Fine deleteMany
   */
  export type FineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fines to delete
     */
    where?: FineWhereInput
    /**
     * Limit how many Fines to delete.
     */
    limit?: number
  }

  /**
   * Fine.transaction
   */
  export type Fine$transactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Transaction
     */
    select?: TransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Transaction
     */
    omit?: TransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransactionInclude<ExtArgs> | null
    where?: TransactionWhereInput
  }

  /**
   * Fine without action
   */
  export type FineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fine
     */
    select?: FineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fine
     */
    omit?: FineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FineInclude<ExtArgs> | null
  }


  /**
   * Model Notification
   */

  export type AggregateNotification = {
    _count: NotificationCountAggregateOutputType | null
    _avg: NotificationAvgAggregateOutputType | null
    _sum: NotificationSumAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  export type NotificationAvgAggregateOutputType = {
    notificationId: number | null
    patronId: number | null
  }

  export type NotificationSumAggregateOutputType = {
    notificationId: number | null
    patronId: number | null
  }

  export type NotificationMinAggregateOutputType = {
    notificationId: number | null
    title: string | null
    message: string | null
    type: string | null
    isRead: boolean | null
    createdAt: Date | null
    patronId: number | null
  }

  export type NotificationMaxAggregateOutputType = {
    notificationId: number | null
    title: string | null
    message: string | null
    type: string | null
    isRead: boolean | null
    createdAt: Date | null
    patronId: number | null
  }

  export type NotificationCountAggregateOutputType = {
    notificationId: number
    title: number
    message: number
    type: number
    isRead: number
    createdAt: number
    patronId: number
    _all: number
  }


  export type NotificationAvgAggregateInputType = {
    notificationId?: true
    patronId?: true
  }

  export type NotificationSumAggregateInputType = {
    notificationId?: true
    patronId?: true
  }

  export type NotificationMinAggregateInputType = {
    notificationId?: true
    title?: true
    message?: true
    type?: true
    isRead?: true
    createdAt?: true
    patronId?: true
  }

  export type NotificationMaxAggregateInputType = {
    notificationId?: true
    title?: true
    message?: true
    type?: true
    isRead?: true
    createdAt?: true
    patronId?: true
  }

  export type NotificationCountAggregateInputType = {
    notificationId?: true
    title?: true
    message?: true
    type?: true
    isRead?: true
    createdAt?: true
    patronId?: true
    _all?: true
  }

  export type NotificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Notification to aggregate.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Notifications
    **/
    _count?: true | NotificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NotificationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NotificationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotificationMaxAggregateInputType
  }

  export type GetNotificationAggregateType<T extends NotificationAggregateArgs> = {
        [P in keyof T & keyof AggregateNotification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotification[P]>
      : GetScalarType<T[P], AggregateNotification[P]>
  }




  export type NotificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotificationWhereInput
    orderBy?: NotificationOrderByWithAggregationInput | NotificationOrderByWithAggregationInput[]
    by: NotificationScalarFieldEnum[] | NotificationScalarFieldEnum
    having?: NotificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotificationCountAggregateInputType | true
    _avg?: NotificationAvgAggregateInputType
    _sum?: NotificationSumAggregateInputType
    _min?: NotificationMinAggregateInputType
    _max?: NotificationMaxAggregateInputType
  }

  export type NotificationGroupByOutputType = {
    notificationId: number
    title: string
    message: string
    type: string
    isRead: boolean
    createdAt: Date
    patronId: number
    _count: NotificationCountAggregateOutputType | null
    _avg: NotificationAvgAggregateOutputType | null
    _sum: NotificationSumAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  type GetNotificationGroupByPayload<T extends NotificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotificationGroupByOutputType[P]>
            : GetScalarType<T[P], NotificationGroupByOutputType[P]>
        }
      >
    >


  export type NotificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    notificationId?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    isRead?: boolean
    createdAt?: boolean
    patronId?: boolean
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notification"]>



  export type NotificationSelectScalar = {
    notificationId?: boolean
    title?: boolean
    message?: boolean
    type?: boolean
    isRead?: boolean
    createdAt?: boolean
    patronId?: boolean
  }

  export type NotificationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"notificationId" | "title" | "message" | "type" | "isRead" | "createdAt" | "patronId", ExtArgs["result"]["notification"]>
  export type NotificationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    patron?: boolean | PatronDefaultArgs<ExtArgs>
  }

  export type $NotificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Notification"
    objects: {
      patron: Prisma.$PatronPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      notificationId: number
      title: string
      message: string
      type: string
      isRead: boolean
      createdAt: Date
      patronId: number
    }, ExtArgs["result"]["notification"]>
    composites: {}
  }

  type NotificationGetPayload<S extends boolean | null | undefined | NotificationDefaultArgs> = $Result.GetResult<Prisma.$NotificationPayload, S>

  type NotificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NotificationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotificationCountAggregateInputType | true
    }

  export interface NotificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Notification'], meta: { name: 'Notification' } }
    /**
     * Find zero or one Notification that matches the filter.
     * @param {NotificationFindUniqueArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotificationFindUniqueArgs>(args: SelectSubset<T, NotificationFindUniqueArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Notification that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NotificationFindUniqueOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotificationFindUniqueOrThrowArgs>(args: SelectSubset<T, NotificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindFirstArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotificationFindFirstArgs>(args?: SelectSubset<T, NotificationFindFirstArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindFirstOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotificationFindFirstOrThrowArgs>(args?: SelectSubset<T, NotificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Notifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Notifications
     * const notifications = await prisma.notification.findMany()
     * 
     * // Get first 10 Notifications
     * const notifications = await prisma.notification.findMany({ take: 10 })
     * 
     * // Only select the `notificationId`
     * const notificationWithNotificationIdOnly = await prisma.notification.findMany({ select: { notificationId: true } })
     * 
     */
    findMany<T extends NotificationFindManyArgs>(args?: SelectSubset<T, NotificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Notification.
     * @param {NotificationCreateArgs} args - Arguments to create a Notification.
     * @example
     * // Create one Notification
     * const Notification = await prisma.notification.create({
     *   data: {
     *     // ... data to create a Notification
     *   }
     * })
     * 
     */
    create<T extends NotificationCreateArgs>(args: SelectSubset<T, NotificationCreateArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Notifications.
     * @param {NotificationCreateManyArgs} args - Arguments to create many Notifications.
     * @example
     * // Create many Notifications
     * const notification = await prisma.notification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NotificationCreateManyArgs>(args?: SelectSubset<T, NotificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Notification.
     * @param {NotificationDeleteArgs} args - Arguments to delete one Notification.
     * @example
     * // Delete one Notification
     * const Notification = await prisma.notification.delete({
     *   where: {
     *     // ... filter to delete one Notification
     *   }
     * })
     * 
     */
    delete<T extends NotificationDeleteArgs>(args: SelectSubset<T, NotificationDeleteArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Notification.
     * @param {NotificationUpdateArgs} args - Arguments to update one Notification.
     * @example
     * // Update one Notification
     * const notification = await prisma.notification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NotificationUpdateArgs>(args: SelectSubset<T, NotificationUpdateArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Notifications.
     * @param {NotificationDeleteManyArgs} args - Arguments to filter Notifications to delete.
     * @example
     * // Delete a few Notifications
     * const { count } = await prisma.notification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NotificationDeleteManyArgs>(args?: SelectSubset<T, NotificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Notifications
     * const notification = await prisma.notification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NotificationUpdateManyArgs>(args: SelectSubset<T, NotificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Notification.
     * @param {NotificationUpsertArgs} args - Arguments to update or create a Notification.
     * @example
     * // Update or create a Notification
     * const notification = await prisma.notification.upsert({
     *   create: {
     *     // ... data to create a Notification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Notification we want to update
     *   }
     * })
     */
    upsert<T extends NotificationUpsertArgs>(args: SelectSubset<T, NotificationUpsertArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationCountArgs} args - Arguments to filter Notifications to count.
     * @example
     * // Count the number of Notifications
     * const count = await prisma.notification.count({
     *   where: {
     *     // ... the filter for the Notifications we want to count
     *   }
     * })
    **/
    count<T extends NotificationCountArgs>(
      args?: Subset<T, NotificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NotificationAggregateArgs>(args: Subset<T, NotificationAggregateArgs>): Prisma.PrismaPromise<GetNotificationAggregateType<T>>

    /**
     * Group by Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NotificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NotificationGroupByArgs['orderBy'] }
        : { orderBy?: NotificationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NotificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Notification model
   */
  readonly fields: NotificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Notification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NotificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    patron<T extends PatronDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatronDefaultArgs<ExtArgs>>): Prisma__PatronClient<$Result.GetResult<Prisma.$PatronPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Notification model
   */
  interface NotificationFieldRefs {
    readonly notificationId: FieldRef<"Notification", 'Int'>
    readonly title: FieldRef<"Notification", 'String'>
    readonly message: FieldRef<"Notification", 'String'>
    readonly type: FieldRef<"Notification", 'String'>
    readonly isRead: FieldRef<"Notification", 'Boolean'>
    readonly createdAt: FieldRef<"Notification", 'DateTime'>
    readonly patronId: FieldRef<"Notification", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Notification findUnique
   */
  export type NotificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification findUniqueOrThrow
   */
  export type NotificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification findFirst
   */
  export type NotificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification findFirstOrThrow
   */
  export type NotificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification findMany
   */
  export type NotificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter, which Notifications to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification create
   */
  export type NotificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * The data needed to create a Notification.
     */
    data: XOR<NotificationCreateInput, NotificationUncheckedCreateInput>
  }

  /**
   * Notification createMany
   */
  export type NotificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Notifications.
     */
    data: NotificationCreateManyInput | NotificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Notification update
   */
  export type NotificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * The data needed to update a Notification.
     */
    data: XOR<NotificationUpdateInput, NotificationUncheckedUpdateInput>
    /**
     * Choose, which Notification to update.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification updateMany
   */
  export type NotificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Notifications.
     */
    data: XOR<NotificationUpdateManyMutationInput, NotificationUncheckedUpdateManyInput>
    /**
     * Filter which Notifications to update
     */
    where?: NotificationWhereInput
    /**
     * Limit how many Notifications to update.
     */
    limit?: number
  }

  /**
   * Notification upsert
   */
  export type NotificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * The filter to search for the Notification to update in case it exists.
     */
    where: NotificationWhereUniqueInput
    /**
     * In case the Notification found by the `where` argument doesn't exist, create a new Notification with this data.
     */
    create: XOR<NotificationCreateInput, NotificationUncheckedCreateInput>
    /**
     * In case the Notification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NotificationUpdateInput, NotificationUncheckedUpdateInput>
  }

  /**
   * Notification delete
   */
  export type NotificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
    /**
     * Filter which Notification to delete.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification deleteMany
   */
  export type NotificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Notifications to delete
     */
    where?: NotificationWhereInput
    /**
     * Limit how many Notifications to delete.
     */
    limit?: number
  }

  /**
   * Notification without action
   */
  export type NotificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Notification
     */
    omit?: NotificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NotificationInclude<ExtArgs> | null
  }


  /**
   * Model LibrarySettings
   */

  export type AggregateLibrarySettings = {
    _count: LibrarySettingsCountAggregateOutputType | null
    _avg: LibrarySettingsAvgAggregateOutputType | null
    _sum: LibrarySettingsSumAggregateOutputType | null
    _min: LibrarySettingsMinAggregateOutputType | null
    _max: LibrarySettingsMaxAggregateOutputType | null
  }

  export type LibrarySettingsAvgAggregateOutputType = {
    librarySettingsId: number | null
    borrowingLimit: number | null
    loanPeriodDays: number | null
    finePerDay: number | null
    maxFineAmount: number | null
    reservationExpiryDays: number | null
    updatedByAdminId: number | null
  }

  export type LibrarySettingsSumAggregateOutputType = {
    librarySettingsId: number | null
    borrowingLimit: number | null
    loanPeriodDays: number | null
    finePerDay: number | null
    maxFineAmount: number | null
    reservationExpiryDays: number | null
    updatedByAdminId: number | null
  }

  export type LibrarySettingsMinAggregateOutputType = {
    librarySettingsId: number | null
    borrowingLimit: number | null
    loanPeriodDays: number | null
    finePerDay: number | null
    maxFineAmount: number | null
    reservationExpiryDays: number | null
    libraryName: string | null
    libraryAddress: string | null
    libraryPhone: string | null
    libraryEmail: string | null
    updatedAt: Date | null
    updatedByAdminId: number | null
  }

  export type LibrarySettingsMaxAggregateOutputType = {
    librarySettingsId: number | null
    borrowingLimit: number | null
    loanPeriodDays: number | null
    finePerDay: number | null
    maxFineAmount: number | null
    reservationExpiryDays: number | null
    libraryName: string | null
    libraryAddress: string | null
    libraryPhone: string | null
    libraryEmail: string | null
    updatedAt: Date | null
    updatedByAdminId: number | null
  }

  export type LibrarySettingsCountAggregateOutputType = {
    librarySettingsId: number
    borrowingLimit: number
    loanPeriodDays: number
    finePerDay: number
    maxFineAmount: number
    reservationExpiryDays: number
    libraryName: number
    libraryAddress: number
    libraryPhone: number
    libraryEmail: number
    updatedAt: number
    updatedByAdminId: number
    _all: number
  }


  export type LibrarySettingsAvgAggregateInputType = {
    librarySettingsId?: true
    borrowingLimit?: true
    loanPeriodDays?: true
    finePerDay?: true
    maxFineAmount?: true
    reservationExpiryDays?: true
    updatedByAdminId?: true
  }

  export type LibrarySettingsSumAggregateInputType = {
    librarySettingsId?: true
    borrowingLimit?: true
    loanPeriodDays?: true
    finePerDay?: true
    maxFineAmount?: true
    reservationExpiryDays?: true
    updatedByAdminId?: true
  }

  export type LibrarySettingsMinAggregateInputType = {
    librarySettingsId?: true
    borrowingLimit?: true
    loanPeriodDays?: true
    finePerDay?: true
    maxFineAmount?: true
    reservationExpiryDays?: true
    libraryName?: true
    libraryAddress?: true
    libraryPhone?: true
    libraryEmail?: true
    updatedAt?: true
    updatedByAdminId?: true
  }

  export type LibrarySettingsMaxAggregateInputType = {
    librarySettingsId?: true
    borrowingLimit?: true
    loanPeriodDays?: true
    finePerDay?: true
    maxFineAmount?: true
    reservationExpiryDays?: true
    libraryName?: true
    libraryAddress?: true
    libraryPhone?: true
    libraryEmail?: true
    updatedAt?: true
    updatedByAdminId?: true
  }

  export type LibrarySettingsCountAggregateInputType = {
    librarySettingsId?: true
    borrowingLimit?: true
    loanPeriodDays?: true
    finePerDay?: true
    maxFineAmount?: true
    reservationExpiryDays?: true
    libraryName?: true
    libraryAddress?: true
    libraryPhone?: true
    libraryEmail?: true
    updatedAt?: true
    updatedByAdminId?: true
    _all?: true
  }

  export type LibrarySettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LibrarySettings to aggregate.
     */
    where?: LibrarySettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibrarySettings to fetch.
     */
    orderBy?: LibrarySettingsOrderByWithRelationInput | LibrarySettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LibrarySettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibrarySettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibrarySettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LibrarySettings
    **/
    _count?: true | LibrarySettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LibrarySettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LibrarySettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LibrarySettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LibrarySettingsMaxAggregateInputType
  }

  export type GetLibrarySettingsAggregateType<T extends LibrarySettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateLibrarySettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLibrarySettings[P]>
      : GetScalarType<T[P], AggregateLibrarySettings[P]>
  }




  export type LibrarySettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LibrarySettingsWhereInput
    orderBy?: LibrarySettingsOrderByWithAggregationInput | LibrarySettingsOrderByWithAggregationInput[]
    by: LibrarySettingsScalarFieldEnum[] | LibrarySettingsScalarFieldEnum
    having?: LibrarySettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LibrarySettingsCountAggregateInputType | true
    _avg?: LibrarySettingsAvgAggregateInputType
    _sum?: LibrarySettingsSumAggregateInputType
    _min?: LibrarySettingsMinAggregateInputType
    _max?: LibrarySettingsMaxAggregateInputType
  }

  export type LibrarySettingsGroupByOutputType = {
    librarySettingsId: number
    borrowingLimit: number
    loanPeriodDays: number
    finePerDay: number
    maxFineAmount: number
    reservationExpiryDays: number
    libraryName: string
    libraryAddress: string | null
    libraryPhone: string | null
    libraryEmail: string | null
    updatedAt: Date
    updatedByAdminId: number | null
    _count: LibrarySettingsCountAggregateOutputType | null
    _avg: LibrarySettingsAvgAggregateOutputType | null
    _sum: LibrarySettingsSumAggregateOutputType | null
    _min: LibrarySettingsMinAggregateOutputType | null
    _max: LibrarySettingsMaxAggregateOutputType | null
  }

  type GetLibrarySettingsGroupByPayload<T extends LibrarySettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LibrarySettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LibrarySettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LibrarySettingsGroupByOutputType[P]>
            : GetScalarType<T[P], LibrarySettingsGroupByOutputType[P]>
        }
      >
    >


  export type LibrarySettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    librarySettingsId?: boolean
    borrowingLimit?: boolean
    loanPeriodDays?: boolean
    finePerDay?: boolean
    maxFineAmount?: boolean
    reservationExpiryDays?: boolean
    libraryName?: boolean
    libraryAddress?: boolean
    libraryPhone?: boolean
    libraryEmail?: boolean
    updatedAt?: boolean
    updatedByAdminId?: boolean
    updatedBy?: boolean | LibrarySettings$updatedByArgs<ExtArgs>
  }, ExtArgs["result"]["librarySettings"]>



  export type LibrarySettingsSelectScalar = {
    librarySettingsId?: boolean
    borrowingLimit?: boolean
    loanPeriodDays?: boolean
    finePerDay?: boolean
    maxFineAmount?: boolean
    reservationExpiryDays?: boolean
    libraryName?: boolean
    libraryAddress?: boolean
    libraryPhone?: boolean
    libraryEmail?: boolean
    updatedAt?: boolean
    updatedByAdminId?: boolean
  }

  export type LibrarySettingsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"librarySettingsId" | "borrowingLimit" | "loanPeriodDays" | "finePerDay" | "maxFineAmount" | "reservationExpiryDays" | "libraryName" | "libraryAddress" | "libraryPhone" | "libraryEmail" | "updatedAt" | "updatedByAdminId", ExtArgs["result"]["librarySettings"]>
  export type LibrarySettingsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    updatedBy?: boolean | LibrarySettings$updatedByArgs<ExtArgs>
  }

  export type $LibrarySettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LibrarySettings"
    objects: {
      updatedBy: Prisma.$AdminPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      librarySettingsId: number
      borrowingLimit: number
      loanPeriodDays: number
      finePerDay: number
      maxFineAmount: number
      reservationExpiryDays: number
      libraryName: string
      libraryAddress: string | null
      libraryPhone: string | null
      libraryEmail: string | null
      updatedAt: Date
      updatedByAdminId: number | null
    }, ExtArgs["result"]["librarySettings"]>
    composites: {}
  }

  type LibrarySettingsGetPayload<S extends boolean | null | undefined | LibrarySettingsDefaultArgs> = $Result.GetResult<Prisma.$LibrarySettingsPayload, S>

  type LibrarySettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LibrarySettingsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LibrarySettingsCountAggregateInputType | true
    }

  export interface LibrarySettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LibrarySettings'], meta: { name: 'LibrarySettings' } }
    /**
     * Find zero or one LibrarySettings that matches the filter.
     * @param {LibrarySettingsFindUniqueArgs} args - Arguments to find a LibrarySettings
     * @example
     * // Get one LibrarySettings
     * const librarySettings = await prisma.librarySettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LibrarySettingsFindUniqueArgs>(args: SelectSubset<T, LibrarySettingsFindUniqueArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LibrarySettings that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LibrarySettingsFindUniqueOrThrowArgs} args - Arguments to find a LibrarySettings
     * @example
     * // Get one LibrarySettings
     * const librarySettings = await prisma.librarySettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LibrarySettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, LibrarySettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LibrarySettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarySettingsFindFirstArgs} args - Arguments to find a LibrarySettings
     * @example
     * // Get one LibrarySettings
     * const librarySettings = await prisma.librarySettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LibrarySettingsFindFirstArgs>(args?: SelectSubset<T, LibrarySettingsFindFirstArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LibrarySettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarySettingsFindFirstOrThrowArgs} args - Arguments to find a LibrarySettings
     * @example
     * // Get one LibrarySettings
     * const librarySettings = await prisma.librarySettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LibrarySettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, LibrarySettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LibrarySettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarySettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LibrarySettings
     * const librarySettings = await prisma.librarySettings.findMany()
     * 
     * // Get first 10 LibrarySettings
     * const librarySettings = await prisma.librarySettings.findMany({ take: 10 })
     * 
     * // Only select the `librarySettingsId`
     * const librarySettingsWithLibrarySettingsIdOnly = await prisma.librarySettings.findMany({ select: { librarySettingsId: true } })
     * 
     */
    findMany<T extends LibrarySettingsFindManyArgs>(args?: SelectSubset<T, LibrarySettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LibrarySettings.
     * @param {LibrarySettingsCreateArgs} args - Arguments to create a LibrarySettings.
     * @example
     * // Create one LibrarySettings
     * const LibrarySettings = await prisma.librarySettings.create({
     *   data: {
     *     // ... data to create a LibrarySettings
     *   }
     * })
     * 
     */
    create<T extends LibrarySettingsCreateArgs>(args: SelectSubset<T, LibrarySettingsCreateArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LibrarySettings.
     * @param {LibrarySettingsCreateManyArgs} args - Arguments to create many LibrarySettings.
     * @example
     * // Create many LibrarySettings
     * const librarySettings = await prisma.librarySettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LibrarySettingsCreateManyArgs>(args?: SelectSubset<T, LibrarySettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a LibrarySettings.
     * @param {LibrarySettingsDeleteArgs} args - Arguments to delete one LibrarySettings.
     * @example
     * // Delete one LibrarySettings
     * const LibrarySettings = await prisma.librarySettings.delete({
     *   where: {
     *     // ... filter to delete one LibrarySettings
     *   }
     * })
     * 
     */
    delete<T extends LibrarySettingsDeleteArgs>(args: SelectSubset<T, LibrarySettingsDeleteArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LibrarySettings.
     * @param {LibrarySettingsUpdateArgs} args - Arguments to update one LibrarySettings.
     * @example
     * // Update one LibrarySettings
     * const librarySettings = await prisma.librarySettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LibrarySettingsUpdateArgs>(args: SelectSubset<T, LibrarySettingsUpdateArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LibrarySettings.
     * @param {LibrarySettingsDeleteManyArgs} args - Arguments to filter LibrarySettings to delete.
     * @example
     * // Delete a few LibrarySettings
     * const { count } = await prisma.librarySettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LibrarySettingsDeleteManyArgs>(args?: SelectSubset<T, LibrarySettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LibrarySettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarySettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LibrarySettings
     * const librarySettings = await prisma.librarySettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LibrarySettingsUpdateManyArgs>(args: SelectSubset<T, LibrarySettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LibrarySettings.
     * @param {LibrarySettingsUpsertArgs} args - Arguments to update or create a LibrarySettings.
     * @example
     * // Update or create a LibrarySettings
     * const librarySettings = await prisma.librarySettings.upsert({
     *   create: {
     *     // ... data to create a LibrarySettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LibrarySettings we want to update
     *   }
     * })
     */
    upsert<T extends LibrarySettingsUpsertArgs>(args: SelectSubset<T, LibrarySettingsUpsertArgs<ExtArgs>>): Prisma__LibrarySettingsClient<$Result.GetResult<Prisma.$LibrarySettingsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LibrarySettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarySettingsCountArgs} args - Arguments to filter LibrarySettings to count.
     * @example
     * // Count the number of LibrarySettings
     * const count = await prisma.librarySettings.count({
     *   where: {
     *     // ... the filter for the LibrarySettings we want to count
     *   }
     * })
    **/
    count<T extends LibrarySettingsCountArgs>(
      args?: Subset<T, LibrarySettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LibrarySettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LibrarySettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarySettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LibrarySettingsAggregateArgs>(args: Subset<T, LibrarySettingsAggregateArgs>): Prisma.PrismaPromise<GetLibrarySettingsAggregateType<T>>

    /**
     * Group by LibrarySettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibrarySettingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LibrarySettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LibrarySettingsGroupByArgs['orderBy'] }
        : { orderBy?: LibrarySettingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LibrarySettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLibrarySettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LibrarySettings model
   */
  readonly fields: LibrarySettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LibrarySettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LibrarySettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    updatedBy<T extends LibrarySettings$updatedByArgs<ExtArgs> = {}>(args?: Subset<T, LibrarySettings$updatedByArgs<ExtArgs>>): Prisma__AdminClient<$Result.GetResult<Prisma.$AdminPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LibrarySettings model
   */
  interface LibrarySettingsFieldRefs {
    readonly librarySettingsId: FieldRef<"LibrarySettings", 'Int'>
    readonly borrowingLimit: FieldRef<"LibrarySettings", 'Int'>
    readonly loanPeriodDays: FieldRef<"LibrarySettings", 'Int'>
    readonly finePerDay: FieldRef<"LibrarySettings", 'Float'>
    readonly maxFineAmount: FieldRef<"LibrarySettings", 'Float'>
    readonly reservationExpiryDays: FieldRef<"LibrarySettings", 'Int'>
    readonly libraryName: FieldRef<"LibrarySettings", 'String'>
    readonly libraryAddress: FieldRef<"LibrarySettings", 'String'>
    readonly libraryPhone: FieldRef<"LibrarySettings", 'String'>
    readonly libraryEmail: FieldRef<"LibrarySettings", 'String'>
    readonly updatedAt: FieldRef<"LibrarySettings", 'DateTime'>
    readonly updatedByAdminId: FieldRef<"LibrarySettings", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * LibrarySettings findUnique
   */
  export type LibrarySettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * Filter, which LibrarySettings to fetch.
     */
    where: LibrarySettingsWhereUniqueInput
  }

  /**
   * LibrarySettings findUniqueOrThrow
   */
  export type LibrarySettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * Filter, which LibrarySettings to fetch.
     */
    where: LibrarySettingsWhereUniqueInput
  }

  /**
   * LibrarySettings findFirst
   */
  export type LibrarySettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * Filter, which LibrarySettings to fetch.
     */
    where?: LibrarySettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibrarySettings to fetch.
     */
    orderBy?: LibrarySettingsOrderByWithRelationInput | LibrarySettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LibrarySettings.
     */
    cursor?: LibrarySettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibrarySettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibrarySettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LibrarySettings.
     */
    distinct?: LibrarySettingsScalarFieldEnum | LibrarySettingsScalarFieldEnum[]
  }

  /**
   * LibrarySettings findFirstOrThrow
   */
  export type LibrarySettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * Filter, which LibrarySettings to fetch.
     */
    where?: LibrarySettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibrarySettings to fetch.
     */
    orderBy?: LibrarySettingsOrderByWithRelationInput | LibrarySettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LibrarySettings.
     */
    cursor?: LibrarySettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibrarySettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibrarySettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LibrarySettings.
     */
    distinct?: LibrarySettingsScalarFieldEnum | LibrarySettingsScalarFieldEnum[]
  }

  /**
   * LibrarySettings findMany
   */
  export type LibrarySettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * Filter, which LibrarySettings to fetch.
     */
    where?: LibrarySettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibrarySettings to fetch.
     */
    orderBy?: LibrarySettingsOrderByWithRelationInput | LibrarySettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LibrarySettings.
     */
    cursor?: LibrarySettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibrarySettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibrarySettings.
     */
    skip?: number
    distinct?: LibrarySettingsScalarFieldEnum | LibrarySettingsScalarFieldEnum[]
  }

  /**
   * LibrarySettings create
   */
  export type LibrarySettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * The data needed to create a LibrarySettings.
     */
    data: XOR<LibrarySettingsCreateInput, LibrarySettingsUncheckedCreateInput>
  }

  /**
   * LibrarySettings createMany
   */
  export type LibrarySettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LibrarySettings.
     */
    data: LibrarySettingsCreateManyInput | LibrarySettingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LibrarySettings update
   */
  export type LibrarySettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * The data needed to update a LibrarySettings.
     */
    data: XOR<LibrarySettingsUpdateInput, LibrarySettingsUncheckedUpdateInput>
    /**
     * Choose, which LibrarySettings to update.
     */
    where: LibrarySettingsWhereUniqueInput
  }

  /**
   * LibrarySettings updateMany
   */
  export type LibrarySettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LibrarySettings.
     */
    data: XOR<LibrarySettingsUpdateManyMutationInput, LibrarySettingsUncheckedUpdateManyInput>
    /**
     * Filter which LibrarySettings to update
     */
    where?: LibrarySettingsWhereInput
    /**
     * Limit how many LibrarySettings to update.
     */
    limit?: number
  }

  /**
   * LibrarySettings upsert
   */
  export type LibrarySettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * The filter to search for the LibrarySettings to update in case it exists.
     */
    where: LibrarySettingsWhereUniqueInput
    /**
     * In case the LibrarySettings found by the `where` argument doesn't exist, create a new LibrarySettings with this data.
     */
    create: XOR<LibrarySettingsCreateInput, LibrarySettingsUncheckedCreateInput>
    /**
     * In case the LibrarySettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LibrarySettingsUpdateInput, LibrarySettingsUncheckedUpdateInput>
  }

  /**
   * LibrarySettings delete
   */
  export type LibrarySettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
    /**
     * Filter which LibrarySettings to delete.
     */
    where: LibrarySettingsWhereUniqueInput
  }

  /**
   * LibrarySettings deleteMany
   */
  export type LibrarySettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LibrarySettings to delete
     */
    where?: LibrarySettingsWhereInput
    /**
     * Limit how many LibrarySettings to delete.
     */
    limit?: number
  }

  /**
   * LibrarySettings.updatedBy
   */
  export type LibrarySettings$updatedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Admin
     */
    select?: AdminSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Admin
     */
    omit?: AdminOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdminInclude<ExtArgs> | null
    where?: AdminWhereInput
  }

  /**
   * LibrarySettings without action
   */
  export type LibrarySettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibrarySettings
     */
    select?: LibrarySettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LibrarySettings
     */
    omit?: LibrarySettingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LibrarySettingsInclude<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogAvgAggregateOutputType = {
    auditId: number | null
    recordId: number | null
    userId: number | null
  }

  export type AuditLogSumAggregateOutputType = {
    auditId: number | null
    recordId: number | null
    userId: number | null
  }

  export type AuditLogMinAggregateOutputType = {
    auditId: number | null
    action: string | null
    tableName: string | null
    recordId: number | null
    oldValues: string | null
    newValues: string | null
    userId: number | null
    userType: string | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    auditId: number | null
    action: string | null
    tableName: string | null
    recordId: number | null
    oldValues: string | null
    newValues: string | null
    userId: number | null
    userType: string | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    auditId: number
    action: number
    tableName: number
    recordId: number
    oldValues: number
    newValues: number
    userId: number
    userType: number
    ipAddress: number
    userAgent: number
    createdAt: number
    _all: number
  }


  export type AuditLogAvgAggregateInputType = {
    auditId?: true
    recordId?: true
    userId?: true
  }

  export type AuditLogSumAggregateInputType = {
    auditId?: true
    recordId?: true
    userId?: true
  }

  export type AuditLogMinAggregateInputType = {
    auditId?: true
    action?: true
    tableName?: true
    recordId?: true
    oldValues?: true
    newValues?: true
    userId?: true
    userType?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    auditId?: true
    action?: true
    tableName?: true
    recordId?: true
    oldValues?: true
    newValues?: true
    userId?: true
    userType?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    auditId?: true
    action?: true
    tableName?: true
    recordId?: true
    oldValues?: true
    newValues?: true
    userId?: true
    userType?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AuditLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AuditLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _avg?: AuditLogAvgAggregateInputType
    _sum?: AuditLogSumAggregateInputType
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    auditId: number
    action: string
    tableName: string
    recordId: number | null
    oldValues: string | null
    newValues: string | null
    userId: number | null
    userType: string | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    auditId?: boolean
    action?: boolean
    tableName?: boolean
    recordId?: boolean
    oldValues?: boolean
    newValues?: boolean
    userId?: boolean
    userType?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>



  export type AuditLogSelectScalar = {
    auditId?: boolean
    action?: boolean
    tableName?: boolean
    recordId?: boolean
    oldValues?: boolean
    newValues?: boolean
    userId?: boolean
    userType?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }

  export type AuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"auditId" | "action" | "tableName" | "recordId" | "oldValues" | "newValues" | "userId" | "userType" | "ipAddress" | "userAgent" | "createdAt", ExtArgs["result"]["auditLog"]>

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      auditId: number
      action: string
      tableName: string
      recordId: number | null
      oldValues: string | null
      newValues: string | null
      userId: number | null
      userType: string | null
      ipAddress: string | null
      userAgent: string | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `auditId`
     * const auditLogWithAuditIdOnly = await prisma.auditLog.findMany({ select: { auditId: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuditLog model
   */
  interface AuditLogFieldRefs {
    readonly auditId: FieldRef<"AuditLog", 'Int'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly tableName: FieldRef<"AuditLog", 'String'>
    readonly recordId: FieldRef<"AuditLog", 'Int'>
    readonly oldValues: FieldRef<"AuditLog", 'String'>
    readonly newValues: FieldRef<"AuditLog", 'String'>
    readonly userId: FieldRef<"AuditLog", 'Int'>
    readonly userType: FieldRef<"AuditLog", 'String'>
    readonly ipAddress: FieldRef<"AuditLog", 'String'>
    readonly userAgent: FieldRef<"AuditLog", 'String'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to delete.
     */
    limit?: number
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PatronScalarFieldEnum: {
    patronId: 'patronId',
    patronEmail: 'patronEmail',
    patronPassword: 'patronPassword',
    patronFirstName: 'patronFirstName',
    patronLastName: 'patronLastName',
    isStudent: 'isStudent',
    isFaculty: 'isFaculty',
    isActive: 'isActive',
    patronCreatedAt: 'patronCreatedAt',
    patronUpdatedAt: 'patronUpdatedAt'
  };

  export type PatronScalarFieldEnum = (typeof PatronScalarFieldEnum)[keyof typeof PatronScalarFieldEnum]


  export const AdminScalarFieldEnum: {
    adminId: 'adminId',
    adminEmail: 'adminEmail',
    adminPassword: 'adminPassword',
    adminFirstName: 'adminFirstName',
    adminLastName: 'adminLastName',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AdminScalarFieldEnum = (typeof AdminScalarFieldEnum)[keyof typeof AdminScalarFieldEnum]


  export const LibrarianScalarFieldEnum: {
    librarianId: 'librarianId',
    librarianEmail: 'librarianEmail',
    librarianPassword: 'librarianPassword',
    librarianFirstName: 'librarianFirstName',
    librarianLastName: 'librarianLastName',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LibrarianScalarFieldEnum = (typeof LibrarianScalarFieldEnum)[keyof typeof LibrarianScalarFieldEnum]


  export const StudentScalarFieldEnum: {
    studentId: 'studentId',
    studentDepartment: 'studentDepartment',
    studentSemester: 'studentSemester',
    studentRollNo: 'studentRollNo',
    studentEnrollmentNumber: 'studentEnrollmentNumber',
    studentProfileImage: 'studentProfileImage',
    studentYear: 'studentYear',
    patronId: 'patronId'
  };

  export type StudentScalarFieldEnum = (typeof StudentScalarFieldEnum)[keyof typeof StudentScalarFieldEnum]


  export const FacultyScalarFieldEnum: {
    facultyId: 'facultyId',
    facultyDepartment: 'facultyDepartment',
    facultyProfileImage: 'facultyProfileImage',
    facultyDesignation: 'facultyDesignation',
    patronId: 'patronId'
  };

  export type FacultyScalarFieldEnum = (typeof FacultyScalarFieldEnum)[keyof typeof FacultyScalarFieldEnum]


  export const CategoryScalarFieldEnum: {
    categoryId: 'categoryId',
    categoryName: 'categoryName',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum]


  export const ItemScalarFieldEnum: {
    itemId: 'itemId',
    title: 'title',
    author: 'author',
    isbn: 'isbn',
    subject: 'subject',
    keywords: 'keywords',
    itemType: 'itemType',
    price: 'price',
    imageUrl: 'imageUrl',
    totalCopies: 'totalCopies',
    availableCopies: 'availableCopies',
    isVisible: 'isVisible',
    description: 'description',
    publicationYear: 'publicationYear',
    publisher: 'publisher',
    language: 'language',
    location: 'location',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    categoryId: 'categoryId'
  };

  export type ItemScalarFieldEnum = (typeof ItemScalarFieldEnum)[keyof typeof ItemScalarFieldEnum]


  export const TransactionScalarFieldEnum: {
    transactionId: 'transactionId',
    borrowedAt: 'borrowedAt',
    returnedAt: 'returnedAt',
    dueDate: 'dueDate',
    isReturned: 'isReturned',
    finePaid: 'finePaid',
    notes: 'notes',
    itemId: 'itemId',
    patronId: 'patronId',
    processedById: 'processedById'
  };

  export type TransactionScalarFieldEnum = (typeof TransactionScalarFieldEnum)[keyof typeof TransactionScalarFieldEnum]


  export const ReservationScalarFieldEnum: {
    reservationId: 'reservationId',
    reservedAt: 'reservedAt',
    expiresAt: 'expiresAt',
    isActive: 'isActive',
    itemId: 'itemId',
    patronId: 'patronId'
  };

  export type ReservationScalarFieldEnum = (typeof ReservationScalarFieldEnum)[keyof typeof ReservationScalarFieldEnum]


  export const FineScalarFieldEnum: {
    fineId: 'fineId',
    amount: 'amount',
    reason: 'reason',
    isPaid: 'isPaid',
    paidAt: 'paidAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    patronId: 'patronId',
    transactionId: 'transactionId'
  };

  export type FineScalarFieldEnum = (typeof FineScalarFieldEnum)[keyof typeof FineScalarFieldEnum]


  export const NotificationScalarFieldEnum: {
    notificationId: 'notificationId',
    title: 'title',
    message: 'message',
    type: 'type',
    isRead: 'isRead',
    createdAt: 'createdAt',
    patronId: 'patronId'
  };

  export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum]


  export const LibrarySettingsScalarFieldEnum: {
    librarySettingsId: 'librarySettingsId',
    borrowingLimit: 'borrowingLimit',
    loanPeriodDays: 'loanPeriodDays',
    finePerDay: 'finePerDay',
    maxFineAmount: 'maxFineAmount',
    reservationExpiryDays: 'reservationExpiryDays',
    libraryName: 'libraryName',
    libraryAddress: 'libraryAddress',
    libraryPhone: 'libraryPhone',
    libraryEmail: 'libraryEmail',
    updatedAt: 'updatedAt',
    updatedByAdminId: 'updatedByAdminId'
  };

  export type LibrarySettingsScalarFieldEnum = (typeof LibrarySettingsScalarFieldEnum)[keyof typeof LibrarySettingsScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    auditId: 'auditId',
    action: 'action',
    tableName: 'tableName',
    recordId: 'recordId',
    oldValues: 'oldValues',
    newValues: 'newValues',
    userId: 'userId',
    userType: 'userType',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const PatronOrderByRelevanceFieldEnum: {
    patronEmail: 'patronEmail',
    patronPassword: 'patronPassword',
    patronFirstName: 'patronFirstName',
    patronLastName: 'patronLastName'
  };

  export type PatronOrderByRelevanceFieldEnum = (typeof PatronOrderByRelevanceFieldEnum)[keyof typeof PatronOrderByRelevanceFieldEnum]


  export const AdminOrderByRelevanceFieldEnum: {
    adminEmail: 'adminEmail',
    adminPassword: 'adminPassword',
    adminFirstName: 'adminFirstName',
    adminLastName: 'adminLastName'
  };

  export type AdminOrderByRelevanceFieldEnum = (typeof AdminOrderByRelevanceFieldEnum)[keyof typeof AdminOrderByRelevanceFieldEnum]


  export const LibrarianOrderByRelevanceFieldEnum: {
    librarianEmail: 'librarianEmail',
    librarianPassword: 'librarianPassword',
    librarianFirstName: 'librarianFirstName',
    librarianLastName: 'librarianLastName'
  };

  export type LibrarianOrderByRelevanceFieldEnum = (typeof LibrarianOrderByRelevanceFieldEnum)[keyof typeof LibrarianOrderByRelevanceFieldEnum]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const StudentOrderByRelevanceFieldEnum: {
    studentDepartment: 'studentDepartment',
    studentProfileImage: 'studentProfileImage'
  };

  export type StudentOrderByRelevanceFieldEnum = (typeof StudentOrderByRelevanceFieldEnum)[keyof typeof StudentOrderByRelevanceFieldEnum]


  export const FacultyOrderByRelevanceFieldEnum: {
    facultyDepartment: 'facultyDepartment',
    facultyProfileImage: 'facultyProfileImage',
    facultyDesignation: 'facultyDesignation'
  };

  export type FacultyOrderByRelevanceFieldEnum = (typeof FacultyOrderByRelevanceFieldEnum)[keyof typeof FacultyOrderByRelevanceFieldEnum]


  export const CategoryOrderByRelevanceFieldEnum: {
    categoryName: 'categoryName',
    description: 'description'
  };

  export type CategoryOrderByRelevanceFieldEnum = (typeof CategoryOrderByRelevanceFieldEnum)[keyof typeof CategoryOrderByRelevanceFieldEnum]


  export const ItemOrderByRelevanceFieldEnum: {
    title: 'title',
    author: 'author',
    isbn: 'isbn',
    subject: 'subject',
    keywords: 'keywords',
    itemType: 'itemType',
    imageUrl: 'imageUrl',
    description: 'description',
    publisher: 'publisher',
    language: 'language',
    location: 'location'
  };

  export type ItemOrderByRelevanceFieldEnum = (typeof ItemOrderByRelevanceFieldEnum)[keyof typeof ItemOrderByRelevanceFieldEnum]


  export const TransactionOrderByRelevanceFieldEnum: {
    notes: 'notes'
  };

  export type TransactionOrderByRelevanceFieldEnum = (typeof TransactionOrderByRelevanceFieldEnum)[keyof typeof TransactionOrderByRelevanceFieldEnum]


  export const FineOrderByRelevanceFieldEnum: {
    reason: 'reason'
  };

  export type FineOrderByRelevanceFieldEnum = (typeof FineOrderByRelevanceFieldEnum)[keyof typeof FineOrderByRelevanceFieldEnum]


  export const NotificationOrderByRelevanceFieldEnum: {
    title: 'title',
    message: 'message',
    type: 'type'
  };

  export type NotificationOrderByRelevanceFieldEnum = (typeof NotificationOrderByRelevanceFieldEnum)[keyof typeof NotificationOrderByRelevanceFieldEnum]


  export const LibrarySettingsOrderByRelevanceFieldEnum: {
    libraryName: 'libraryName',
    libraryAddress: 'libraryAddress',
    libraryPhone: 'libraryPhone',
    libraryEmail: 'libraryEmail'
  };

  export type LibrarySettingsOrderByRelevanceFieldEnum = (typeof LibrarySettingsOrderByRelevanceFieldEnum)[keyof typeof LibrarySettingsOrderByRelevanceFieldEnum]


  export const AuditLogOrderByRelevanceFieldEnum: {
    action: 'action',
    tableName: 'tableName',
    oldValues: 'oldValues',
    newValues: 'newValues',
    userType: 'userType',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent'
  };

  export type AuditLogOrderByRelevanceFieldEnum = (typeof AuditLogOrderByRelevanceFieldEnum)[keyof typeof AuditLogOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type PatronWhereInput = {
    AND?: PatronWhereInput | PatronWhereInput[]
    OR?: PatronWhereInput[]
    NOT?: PatronWhereInput | PatronWhereInput[]
    patronId?: IntFilter<"Patron"> | number
    patronEmail?: StringFilter<"Patron"> | string
    patronPassword?: StringFilter<"Patron"> | string
    patronFirstName?: StringFilter<"Patron"> | string
    patronLastName?: StringFilter<"Patron"> | string
    isStudent?: BoolFilter<"Patron"> | boolean
    isFaculty?: BoolFilter<"Patron"> | boolean
    isActive?: BoolFilter<"Patron"> | boolean
    patronCreatedAt?: DateTimeFilter<"Patron"> | Date | string
    patronUpdatedAt?: DateTimeFilter<"Patron"> | Date | string
    studentProfile?: XOR<StudentNullableScalarRelationFilter, StudentWhereInput> | null
    facultyProfile?: XOR<FacultyNullableScalarRelationFilter, FacultyWhereInput> | null
    borrowedItems?: TransactionListRelationFilter
    reservations?: ReservationListRelationFilter
    fines?: FineListRelationFilter
    notifications?: NotificationListRelationFilter
  }

  export type PatronOrderByWithRelationInput = {
    patronId?: SortOrder
    patronEmail?: SortOrder
    patronPassword?: SortOrder
    patronFirstName?: SortOrder
    patronLastName?: SortOrder
    isStudent?: SortOrder
    isFaculty?: SortOrder
    isActive?: SortOrder
    patronCreatedAt?: SortOrder
    patronUpdatedAt?: SortOrder
    studentProfile?: StudentOrderByWithRelationInput
    facultyProfile?: FacultyOrderByWithRelationInput
    borrowedItems?: TransactionOrderByRelationAggregateInput
    reservations?: ReservationOrderByRelationAggregateInput
    fines?: FineOrderByRelationAggregateInput
    notifications?: NotificationOrderByRelationAggregateInput
    _relevance?: PatronOrderByRelevanceInput
  }

  export type PatronWhereUniqueInput = Prisma.AtLeast<{
    patronId?: number
    patronEmail?: string
    AND?: PatronWhereInput | PatronWhereInput[]
    OR?: PatronWhereInput[]
    NOT?: PatronWhereInput | PatronWhereInput[]
    patronPassword?: StringFilter<"Patron"> | string
    patronFirstName?: StringFilter<"Patron"> | string
    patronLastName?: StringFilter<"Patron"> | string
    isStudent?: BoolFilter<"Patron"> | boolean
    isFaculty?: BoolFilter<"Patron"> | boolean
    isActive?: BoolFilter<"Patron"> | boolean
    patronCreatedAt?: DateTimeFilter<"Patron"> | Date | string
    patronUpdatedAt?: DateTimeFilter<"Patron"> | Date | string
    studentProfile?: XOR<StudentNullableScalarRelationFilter, StudentWhereInput> | null
    facultyProfile?: XOR<FacultyNullableScalarRelationFilter, FacultyWhereInput> | null
    borrowedItems?: TransactionListRelationFilter
    reservations?: ReservationListRelationFilter
    fines?: FineListRelationFilter
    notifications?: NotificationListRelationFilter
  }, "patronId" | "patronEmail">

  export type PatronOrderByWithAggregationInput = {
    patronId?: SortOrder
    patronEmail?: SortOrder
    patronPassword?: SortOrder
    patronFirstName?: SortOrder
    patronLastName?: SortOrder
    isStudent?: SortOrder
    isFaculty?: SortOrder
    isActive?: SortOrder
    patronCreatedAt?: SortOrder
    patronUpdatedAt?: SortOrder
    _count?: PatronCountOrderByAggregateInput
    _avg?: PatronAvgOrderByAggregateInput
    _max?: PatronMaxOrderByAggregateInput
    _min?: PatronMinOrderByAggregateInput
    _sum?: PatronSumOrderByAggregateInput
  }

  export type PatronScalarWhereWithAggregatesInput = {
    AND?: PatronScalarWhereWithAggregatesInput | PatronScalarWhereWithAggregatesInput[]
    OR?: PatronScalarWhereWithAggregatesInput[]
    NOT?: PatronScalarWhereWithAggregatesInput | PatronScalarWhereWithAggregatesInput[]
    patronId?: IntWithAggregatesFilter<"Patron"> | number
    patronEmail?: StringWithAggregatesFilter<"Patron"> | string
    patronPassword?: StringWithAggregatesFilter<"Patron"> | string
    patronFirstName?: StringWithAggregatesFilter<"Patron"> | string
    patronLastName?: StringWithAggregatesFilter<"Patron"> | string
    isStudent?: BoolWithAggregatesFilter<"Patron"> | boolean
    isFaculty?: BoolWithAggregatesFilter<"Patron"> | boolean
    isActive?: BoolWithAggregatesFilter<"Patron"> | boolean
    patronCreatedAt?: DateTimeWithAggregatesFilter<"Patron"> | Date | string
    patronUpdatedAt?: DateTimeWithAggregatesFilter<"Patron"> | Date | string
  }

  export type AdminWhereInput = {
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    adminId?: IntFilter<"Admin"> | number
    adminEmail?: StringFilter<"Admin"> | string
    adminPassword?: StringFilter<"Admin"> | string
    adminFirstName?: StringFilter<"Admin"> | string
    adminLastName?: StringFilter<"Admin"> | string
    isActive?: BoolFilter<"Admin"> | boolean
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
    updatedSettings?: LibrarySettingsListRelationFilter
  }

  export type AdminOrderByWithRelationInput = {
    adminId?: SortOrder
    adminEmail?: SortOrder
    adminPassword?: SortOrder
    adminFirstName?: SortOrder
    adminLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    updatedSettings?: LibrarySettingsOrderByRelationAggregateInput
    _relevance?: AdminOrderByRelevanceInput
  }

  export type AdminWhereUniqueInput = Prisma.AtLeast<{
    adminId?: number
    adminEmail?: string
    AND?: AdminWhereInput | AdminWhereInput[]
    OR?: AdminWhereInput[]
    NOT?: AdminWhereInput | AdminWhereInput[]
    adminPassword?: StringFilter<"Admin"> | string
    adminFirstName?: StringFilter<"Admin"> | string
    adminLastName?: StringFilter<"Admin"> | string
    isActive?: BoolFilter<"Admin"> | boolean
    createdAt?: DateTimeFilter<"Admin"> | Date | string
    updatedAt?: DateTimeFilter<"Admin"> | Date | string
    updatedSettings?: LibrarySettingsListRelationFilter
  }, "adminId" | "adminEmail">

  export type AdminOrderByWithAggregationInput = {
    adminId?: SortOrder
    adminEmail?: SortOrder
    adminPassword?: SortOrder
    adminFirstName?: SortOrder
    adminLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AdminCountOrderByAggregateInput
    _avg?: AdminAvgOrderByAggregateInput
    _max?: AdminMaxOrderByAggregateInput
    _min?: AdminMinOrderByAggregateInput
    _sum?: AdminSumOrderByAggregateInput
  }

  export type AdminScalarWhereWithAggregatesInput = {
    AND?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    OR?: AdminScalarWhereWithAggregatesInput[]
    NOT?: AdminScalarWhereWithAggregatesInput | AdminScalarWhereWithAggregatesInput[]
    adminId?: IntWithAggregatesFilter<"Admin"> | number
    adminEmail?: StringWithAggregatesFilter<"Admin"> | string
    adminPassword?: StringWithAggregatesFilter<"Admin"> | string
    adminFirstName?: StringWithAggregatesFilter<"Admin"> | string
    adminLastName?: StringWithAggregatesFilter<"Admin"> | string
    isActive?: BoolWithAggregatesFilter<"Admin"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Admin"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Admin"> | Date | string
  }

  export type LibrarianWhereInput = {
    AND?: LibrarianWhereInput | LibrarianWhereInput[]
    OR?: LibrarianWhereInput[]
    NOT?: LibrarianWhereInput | LibrarianWhereInput[]
    librarianId?: IntFilter<"Librarian"> | number
    librarianEmail?: StringFilter<"Librarian"> | string
    librarianPassword?: StringFilter<"Librarian"> | string
    librarianFirstName?: StringFilter<"Librarian"> | string
    librarianLastName?: StringFilter<"Librarian"> | string
    isActive?: BoolFilter<"Librarian"> | boolean
    createdAt?: DateTimeFilter<"Librarian"> | Date | string
    updatedAt?: DateTimeFilter<"Librarian"> | Date | string
    processedTransactions?: TransactionListRelationFilter
  }

  export type LibrarianOrderByWithRelationInput = {
    librarianId?: SortOrder
    librarianEmail?: SortOrder
    librarianPassword?: SortOrder
    librarianFirstName?: SortOrder
    librarianLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    processedTransactions?: TransactionOrderByRelationAggregateInput
    _relevance?: LibrarianOrderByRelevanceInput
  }

  export type LibrarianWhereUniqueInput = Prisma.AtLeast<{
    librarianId?: number
    librarianEmail?: string
    AND?: LibrarianWhereInput | LibrarianWhereInput[]
    OR?: LibrarianWhereInput[]
    NOT?: LibrarianWhereInput | LibrarianWhereInput[]
    librarianPassword?: StringFilter<"Librarian"> | string
    librarianFirstName?: StringFilter<"Librarian"> | string
    librarianLastName?: StringFilter<"Librarian"> | string
    isActive?: BoolFilter<"Librarian"> | boolean
    createdAt?: DateTimeFilter<"Librarian"> | Date | string
    updatedAt?: DateTimeFilter<"Librarian"> | Date | string
    processedTransactions?: TransactionListRelationFilter
  }, "librarianId" | "librarianEmail">

  export type LibrarianOrderByWithAggregationInput = {
    librarianId?: SortOrder
    librarianEmail?: SortOrder
    librarianPassword?: SortOrder
    librarianFirstName?: SortOrder
    librarianLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LibrarianCountOrderByAggregateInput
    _avg?: LibrarianAvgOrderByAggregateInput
    _max?: LibrarianMaxOrderByAggregateInput
    _min?: LibrarianMinOrderByAggregateInput
    _sum?: LibrarianSumOrderByAggregateInput
  }

  export type LibrarianScalarWhereWithAggregatesInput = {
    AND?: LibrarianScalarWhereWithAggregatesInput | LibrarianScalarWhereWithAggregatesInput[]
    OR?: LibrarianScalarWhereWithAggregatesInput[]
    NOT?: LibrarianScalarWhereWithAggregatesInput | LibrarianScalarWhereWithAggregatesInput[]
    librarianId?: IntWithAggregatesFilter<"Librarian"> | number
    librarianEmail?: StringWithAggregatesFilter<"Librarian"> | string
    librarianPassword?: StringWithAggregatesFilter<"Librarian"> | string
    librarianFirstName?: StringWithAggregatesFilter<"Librarian"> | string
    librarianLastName?: StringWithAggregatesFilter<"Librarian"> | string
    isActive?: BoolWithAggregatesFilter<"Librarian"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Librarian"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Librarian"> | Date | string
  }

  export type StudentWhereInput = {
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    studentId?: IntFilter<"Student"> | number
    studentDepartment?: StringNullableFilter<"Student"> | string | null
    studentSemester?: IntNullableFilter<"Student"> | number | null
    studentRollNo?: IntNullableFilter<"Student"> | number | null
    studentEnrollmentNumber?: IntNullableFilter<"Student"> | number | null
    studentProfileImage?: StringNullableFilter<"Student"> | string | null
    studentYear?: IntNullableFilter<"Student"> | number | null
    patronId?: IntFilter<"Student"> | number
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }

  export type StudentOrderByWithRelationInput = {
    studentId?: SortOrder
    studentDepartment?: SortOrderInput | SortOrder
    studentSemester?: SortOrderInput | SortOrder
    studentRollNo?: SortOrderInput | SortOrder
    studentEnrollmentNumber?: SortOrderInput | SortOrder
    studentProfileImage?: SortOrderInput | SortOrder
    studentYear?: SortOrderInput | SortOrder
    patronId?: SortOrder
    patron?: PatronOrderByWithRelationInput
    _relevance?: StudentOrderByRelevanceInput
  }

  export type StudentWhereUniqueInput = Prisma.AtLeast<{
    studentId?: number
    studentEnrollmentNumber?: number
    patronId?: number
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    studentDepartment?: StringNullableFilter<"Student"> | string | null
    studentSemester?: IntNullableFilter<"Student"> | number | null
    studentRollNo?: IntNullableFilter<"Student"> | number | null
    studentProfileImage?: StringNullableFilter<"Student"> | string | null
    studentYear?: IntNullableFilter<"Student"> | number | null
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }, "studentId" | "studentEnrollmentNumber" | "patronId">

  export type StudentOrderByWithAggregationInput = {
    studentId?: SortOrder
    studentDepartment?: SortOrderInput | SortOrder
    studentSemester?: SortOrderInput | SortOrder
    studentRollNo?: SortOrderInput | SortOrder
    studentEnrollmentNumber?: SortOrderInput | SortOrder
    studentProfileImage?: SortOrderInput | SortOrder
    studentYear?: SortOrderInput | SortOrder
    patronId?: SortOrder
    _count?: StudentCountOrderByAggregateInput
    _avg?: StudentAvgOrderByAggregateInput
    _max?: StudentMaxOrderByAggregateInput
    _min?: StudentMinOrderByAggregateInput
    _sum?: StudentSumOrderByAggregateInput
  }

  export type StudentScalarWhereWithAggregatesInput = {
    AND?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    OR?: StudentScalarWhereWithAggregatesInput[]
    NOT?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    studentId?: IntWithAggregatesFilter<"Student"> | number
    studentDepartment?: StringNullableWithAggregatesFilter<"Student"> | string | null
    studentSemester?: IntNullableWithAggregatesFilter<"Student"> | number | null
    studentRollNo?: IntNullableWithAggregatesFilter<"Student"> | number | null
    studentEnrollmentNumber?: IntNullableWithAggregatesFilter<"Student"> | number | null
    studentProfileImage?: StringNullableWithAggregatesFilter<"Student"> | string | null
    studentYear?: IntNullableWithAggregatesFilter<"Student"> | number | null
    patronId?: IntWithAggregatesFilter<"Student"> | number
  }

  export type FacultyWhereInput = {
    AND?: FacultyWhereInput | FacultyWhereInput[]
    OR?: FacultyWhereInput[]
    NOT?: FacultyWhereInput | FacultyWhereInput[]
    facultyId?: IntFilter<"Faculty"> | number
    facultyDepartment?: StringNullableFilter<"Faculty"> | string | null
    facultyProfileImage?: StringNullableFilter<"Faculty"> | string | null
    facultyDesignation?: StringNullableFilter<"Faculty"> | string | null
    patronId?: IntFilter<"Faculty"> | number
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }

  export type FacultyOrderByWithRelationInput = {
    facultyId?: SortOrder
    facultyDepartment?: SortOrderInput | SortOrder
    facultyProfileImage?: SortOrderInput | SortOrder
    facultyDesignation?: SortOrderInput | SortOrder
    patronId?: SortOrder
    patron?: PatronOrderByWithRelationInput
    _relevance?: FacultyOrderByRelevanceInput
  }

  export type FacultyWhereUniqueInput = Prisma.AtLeast<{
    facultyId?: number
    patronId?: number
    AND?: FacultyWhereInput | FacultyWhereInput[]
    OR?: FacultyWhereInput[]
    NOT?: FacultyWhereInput | FacultyWhereInput[]
    facultyDepartment?: StringNullableFilter<"Faculty"> | string | null
    facultyProfileImage?: StringNullableFilter<"Faculty"> | string | null
    facultyDesignation?: StringNullableFilter<"Faculty"> | string | null
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }, "facultyId" | "patronId">

  export type FacultyOrderByWithAggregationInput = {
    facultyId?: SortOrder
    facultyDepartment?: SortOrderInput | SortOrder
    facultyProfileImage?: SortOrderInput | SortOrder
    facultyDesignation?: SortOrderInput | SortOrder
    patronId?: SortOrder
    _count?: FacultyCountOrderByAggregateInput
    _avg?: FacultyAvgOrderByAggregateInput
    _max?: FacultyMaxOrderByAggregateInput
    _min?: FacultyMinOrderByAggregateInput
    _sum?: FacultySumOrderByAggregateInput
  }

  export type FacultyScalarWhereWithAggregatesInput = {
    AND?: FacultyScalarWhereWithAggregatesInput | FacultyScalarWhereWithAggregatesInput[]
    OR?: FacultyScalarWhereWithAggregatesInput[]
    NOT?: FacultyScalarWhereWithAggregatesInput | FacultyScalarWhereWithAggregatesInput[]
    facultyId?: IntWithAggregatesFilter<"Faculty"> | number
    facultyDepartment?: StringNullableWithAggregatesFilter<"Faculty"> | string | null
    facultyProfileImage?: StringNullableWithAggregatesFilter<"Faculty"> | string | null
    facultyDesignation?: StringNullableWithAggregatesFilter<"Faculty"> | string | null
    patronId?: IntWithAggregatesFilter<"Faculty"> | number
  }

  export type CategoryWhereInput = {
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    categoryId?: IntFilter<"Category"> | number
    categoryName?: StringFilter<"Category"> | string
    description?: StringNullableFilter<"Category"> | string | null
    isActive?: BoolFilter<"Category"> | boolean
    createdAt?: DateTimeFilter<"Category"> | Date | string
    updatedAt?: DateTimeFilter<"Category"> | Date | string
    items?: ItemListRelationFilter
  }

  export type CategoryOrderByWithRelationInput = {
    categoryId?: SortOrder
    categoryName?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    items?: ItemOrderByRelationAggregateInput
    _relevance?: CategoryOrderByRelevanceInput
  }

  export type CategoryWhereUniqueInput = Prisma.AtLeast<{
    categoryId?: number
    categoryName?: string
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    description?: StringNullableFilter<"Category"> | string | null
    isActive?: BoolFilter<"Category"> | boolean
    createdAt?: DateTimeFilter<"Category"> | Date | string
    updatedAt?: DateTimeFilter<"Category"> | Date | string
    items?: ItemListRelationFilter
  }, "categoryId" | "categoryName">

  export type CategoryOrderByWithAggregationInput = {
    categoryId?: SortOrder
    categoryName?: SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CategoryCountOrderByAggregateInput
    _avg?: CategoryAvgOrderByAggregateInput
    _max?: CategoryMaxOrderByAggregateInput
    _min?: CategoryMinOrderByAggregateInput
    _sum?: CategorySumOrderByAggregateInput
  }

  export type CategoryScalarWhereWithAggregatesInput = {
    AND?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    OR?: CategoryScalarWhereWithAggregatesInput[]
    NOT?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    categoryId?: IntWithAggregatesFilter<"Category"> | number
    categoryName?: StringWithAggregatesFilter<"Category"> | string
    description?: StringNullableWithAggregatesFilter<"Category"> | string | null
    isActive?: BoolWithAggregatesFilter<"Category"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Category"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Category"> | Date | string
  }

  export type ItemWhereInput = {
    AND?: ItemWhereInput | ItemWhereInput[]
    OR?: ItemWhereInput[]
    NOT?: ItemWhereInput | ItemWhereInput[]
    itemId?: IntFilter<"Item"> | number
    title?: StringFilter<"Item"> | string
    author?: StringFilter<"Item"> | string
    isbn?: StringNullableFilter<"Item"> | string | null
    subject?: StringNullableFilter<"Item"> | string | null
    keywords?: StringNullableFilter<"Item"> | string | null
    itemType?: StringFilter<"Item"> | string
    price?: FloatFilter<"Item"> | number
    imageUrl?: StringNullableFilter<"Item"> | string | null
    totalCopies?: IntFilter<"Item"> | number
    availableCopies?: IntFilter<"Item"> | number
    isVisible?: BoolFilter<"Item"> | boolean
    description?: StringNullableFilter<"Item"> | string | null
    publicationYear?: IntNullableFilter<"Item"> | number | null
    publisher?: StringNullableFilter<"Item"> | string | null
    language?: StringNullableFilter<"Item"> | string | null
    location?: StringNullableFilter<"Item"> | string | null
    createdAt?: DateTimeFilter<"Item"> | Date | string
    updatedAt?: DateTimeFilter<"Item"> | Date | string
    categoryId?: IntNullableFilter<"Item"> | number | null
    category?: XOR<CategoryNullableScalarRelationFilter, CategoryWhereInput> | null
    transactions?: TransactionListRelationFilter
    reservations?: ReservationListRelationFilter
  }

  export type ItemOrderByWithRelationInput = {
    itemId?: SortOrder
    title?: SortOrder
    author?: SortOrder
    isbn?: SortOrderInput | SortOrder
    subject?: SortOrderInput | SortOrder
    keywords?: SortOrderInput | SortOrder
    itemType?: SortOrder
    price?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    totalCopies?: SortOrder
    availableCopies?: SortOrder
    isVisible?: SortOrder
    description?: SortOrderInput | SortOrder
    publicationYear?: SortOrderInput | SortOrder
    publisher?: SortOrderInput | SortOrder
    language?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrderInput | SortOrder
    category?: CategoryOrderByWithRelationInput
    transactions?: TransactionOrderByRelationAggregateInput
    reservations?: ReservationOrderByRelationAggregateInput
    _relevance?: ItemOrderByRelevanceInput
  }

  export type ItemWhereUniqueInput = Prisma.AtLeast<{
    itemId?: number
    isbn?: string
    AND?: ItemWhereInput | ItemWhereInput[]
    OR?: ItemWhereInput[]
    NOT?: ItemWhereInput | ItemWhereInput[]
    title?: StringFilter<"Item"> | string
    author?: StringFilter<"Item"> | string
    subject?: StringNullableFilter<"Item"> | string | null
    keywords?: StringNullableFilter<"Item"> | string | null
    itemType?: StringFilter<"Item"> | string
    price?: FloatFilter<"Item"> | number
    imageUrl?: StringNullableFilter<"Item"> | string | null
    totalCopies?: IntFilter<"Item"> | number
    availableCopies?: IntFilter<"Item"> | number
    isVisible?: BoolFilter<"Item"> | boolean
    description?: StringNullableFilter<"Item"> | string | null
    publicationYear?: IntNullableFilter<"Item"> | number | null
    publisher?: StringNullableFilter<"Item"> | string | null
    language?: StringNullableFilter<"Item"> | string | null
    location?: StringNullableFilter<"Item"> | string | null
    createdAt?: DateTimeFilter<"Item"> | Date | string
    updatedAt?: DateTimeFilter<"Item"> | Date | string
    categoryId?: IntNullableFilter<"Item"> | number | null
    category?: XOR<CategoryNullableScalarRelationFilter, CategoryWhereInput> | null
    transactions?: TransactionListRelationFilter
    reservations?: ReservationListRelationFilter
  }, "itemId" | "isbn">

  export type ItemOrderByWithAggregationInput = {
    itemId?: SortOrder
    title?: SortOrder
    author?: SortOrder
    isbn?: SortOrderInput | SortOrder
    subject?: SortOrderInput | SortOrder
    keywords?: SortOrderInput | SortOrder
    itemType?: SortOrder
    price?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    totalCopies?: SortOrder
    availableCopies?: SortOrder
    isVisible?: SortOrder
    description?: SortOrderInput | SortOrder
    publicationYear?: SortOrderInput | SortOrder
    publisher?: SortOrderInput | SortOrder
    language?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrderInput | SortOrder
    _count?: ItemCountOrderByAggregateInput
    _avg?: ItemAvgOrderByAggregateInput
    _max?: ItemMaxOrderByAggregateInput
    _min?: ItemMinOrderByAggregateInput
    _sum?: ItemSumOrderByAggregateInput
  }

  export type ItemScalarWhereWithAggregatesInput = {
    AND?: ItemScalarWhereWithAggregatesInput | ItemScalarWhereWithAggregatesInput[]
    OR?: ItemScalarWhereWithAggregatesInput[]
    NOT?: ItemScalarWhereWithAggregatesInput | ItemScalarWhereWithAggregatesInput[]
    itemId?: IntWithAggregatesFilter<"Item"> | number
    title?: StringWithAggregatesFilter<"Item"> | string
    author?: StringWithAggregatesFilter<"Item"> | string
    isbn?: StringNullableWithAggregatesFilter<"Item"> | string | null
    subject?: StringNullableWithAggregatesFilter<"Item"> | string | null
    keywords?: StringNullableWithAggregatesFilter<"Item"> | string | null
    itemType?: StringWithAggregatesFilter<"Item"> | string
    price?: FloatWithAggregatesFilter<"Item"> | number
    imageUrl?: StringNullableWithAggregatesFilter<"Item"> | string | null
    totalCopies?: IntWithAggregatesFilter<"Item"> | number
    availableCopies?: IntWithAggregatesFilter<"Item"> | number
    isVisible?: BoolWithAggregatesFilter<"Item"> | boolean
    description?: StringNullableWithAggregatesFilter<"Item"> | string | null
    publicationYear?: IntNullableWithAggregatesFilter<"Item"> | number | null
    publisher?: StringNullableWithAggregatesFilter<"Item"> | string | null
    language?: StringNullableWithAggregatesFilter<"Item"> | string | null
    location?: StringNullableWithAggregatesFilter<"Item"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Item"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Item"> | Date | string
    categoryId?: IntNullableWithAggregatesFilter<"Item"> | number | null
  }

  export type TransactionWhereInput = {
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    transactionId?: IntFilter<"Transaction"> | number
    borrowedAt?: DateTimeFilter<"Transaction"> | Date | string
    returnedAt?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    dueDate?: DateTimeFilter<"Transaction"> | Date | string
    isReturned?: BoolFilter<"Transaction"> | boolean
    finePaid?: FloatNullableFilter<"Transaction"> | number | null
    notes?: StringNullableFilter<"Transaction"> | string | null
    itemId?: IntFilter<"Transaction"> | number
    patronId?: IntFilter<"Transaction"> | number
    processedById?: IntNullableFilter<"Transaction"> | number | null
    item?: XOR<ItemScalarRelationFilter, ItemWhereInput>
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
    processedBy?: XOR<LibrarianNullableScalarRelationFilter, LibrarianWhereInput> | null
    fines?: FineListRelationFilter
  }

  export type TransactionOrderByWithRelationInput = {
    transactionId?: SortOrder
    borrowedAt?: SortOrder
    returnedAt?: SortOrderInput | SortOrder
    dueDate?: SortOrder
    isReturned?: SortOrder
    finePaid?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    processedById?: SortOrderInput | SortOrder
    item?: ItemOrderByWithRelationInput
    patron?: PatronOrderByWithRelationInput
    processedBy?: LibrarianOrderByWithRelationInput
    fines?: FineOrderByRelationAggregateInput
    _relevance?: TransactionOrderByRelevanceInput
  }

  export type TransactionWhereUniqueInput = Prisma.AtLeast<{
    transactionId?: number
    AND?: TransactionWhereInput | TransactionWhereInput[]
    OR?: TransactionWhereInput[]
    NOT?: TransactionWhereInput | TransactionWhereInput[]
    borrowedAt?: DateTimeFilter<"Transaction"> | Date | string
    returnedAt?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    dueDate?: DateTimeFilter<"Transaction"> | Date | string
    isReturned?: BoolFilter<"Transaction"> | boolean
    finePaid?: FloatNullableFilter<"Transaction"> | number | null
    notes?: StringNullableFilter<"Transaction"> | string | null
    itemId?: IntFilter<"Transaction"> | number
    patronId?: IntFilter<"Transaction"> | number
    processedById?: IntNullableFilter<"Transaction"> | number | null
    item?: XOR<ItemScalarRelationFilter, ItemWhereInput>
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
    processedBy?: XOR<LibrarianNullableScalarRelationFilter, LibrarianWhereInput> | null
    fines?: FineListRelationFilter
  }, "transactionId">

  export type TransactionOrderByWithAggregationInput = {
    transactionId?: SortOrder
    borrowedAt?: SortOrder
    returnedAt?: SortOrderInput | SortOrder
    dueDate?: SortOrder
    isReturned?: SortOrder
    finePaid?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    processedById?: SortOrderInput | SortOrder
    _count?: TransactionCountOrderByAggregateInput
    _avg?: TransactionAvgOrderByAggregateInput
    _max?: TransactionMaxOrderByAggregateInput
    _min?: TransactionMinOrderByAggregateInput
    _sum?: TransactionSumOrderByAggregateInput
  }

  export type TransactionScalarWhereWithAggregatesInput = {
    AND?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    OR?: TransactionScalarWhereWithAggregatesInput[]
    NOT?: TransactionScalarWhereWithAggregatesInput | TransactionScalarWhereWithAggregatesInput[]
    transactionId?: IntWithAggregatesFilter<"Transaction"> | number
    borrowedAt?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
    returnedAt?: DateTimeNullableWithAggregatesFilter<"Transaction"> | Date | string | null
    dueDate?: DateTimeWithAggregatesFilter<"Transaction"> | Date | string
    isReturned?: BoolWithAggregatesFilter<"Transaction"> | boolean
    finePaid?: FloatNullableWithAggregatesFilter<"Transaction"> | number | null
    notes?: StringNullableWithAggregatesFilter<"Transaction"> | string | null
    itemId?: IntWithAggregatesFilter<"Transaction"> | number
    patronId?: IntWithAggregatesFilter<"Transaction"> | number
    processedById?: IntNullableWithAggregatesFilter<"Transaction"> | number | null
  }

  export type ReservationWhereInput = {
    AND?: ReservationWhereInput | ReservationWhereInput[]
    OR?: ReservationWhereInput[]
    NOT?: ReservationWhereInput | ReservationWhereInput[]
    reservationId?: IntFilter<"Reservation"> | number
    reservedAt?: DateTimeFilter<"Reservation"> | Date | string
    expiresAt?: DateTimeFilter<"Reservation"> | Date | string
    isActive?: BoolFilter<"Reservation"> | boolean
    itemId?: IntFilter<"Reservation"> | number
    patronId?: IntFilter<"Reservation"> | number
    item?: XOR<ItemScalarRelationFilter, ItemWhereInput>
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }

  export type ReservationOrderByWithRelationInput = {
    reservationId?: SortOrder
    reservedAt?: SortOrder
    expiresAt?: SortOrder
    isActive?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    item?: ItemOrderByWithRelationInput
    patron?: PatronOrderByWithRelationInput
  }

  export type ReservationWhereUniqueInput = Prisma.AtLeast<{
    reservationId?: number
    itemId_patronId?: ReservationItemIdPatronIdCompoundUniqueInput
    AND?: ReservationWhereInput | ReservationWhereInput[]
    OR?: ReservationWhereInput[]
    NOT?: ReservationWhereInput | ReservationWhereInput[]
    reservedAt?: DateTimeFilter<"Reservation"> | Date | string
    expiresAt?: DateTimeFilter<"Reservation"> | Date | string
    isActive?: BoolFilter<"Reservation"> | boolean
    itemId?: IntFilter<"Reservation"> | number
    patronId?: IntFilter<"Reservation"> | number
    item?: XOR<ItemScalarRelationFilter, ItemWhereInput>
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }, "reservationId" | "itemId_patronId">

  export type ReservationOrderByWithAggregationInput = {
    reservationId?: SortOrder
    reservedAt?: SortOrder
    expiresAt?: SortOrder
    isActive?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    _count?: ReservationCountOrderByAggregateInput
    _avg?: ReservationAvgOrderByAggregateInput
    _max?: ReservationMaxOrderByAggregateInput
    _min?: ReservationMinOrderByAggregateInput
    _sum?: ReservationSumOrderByAggregateInput
  }

  export type ReservationScalarWhereWithAggregatesInput = {
    AND?: ReservationScalarWhereWithAggregatesInput | ReservationScalarWhereWithAggregatesInput[]
    OR?: ReservationScalarWhereWithAggregatesInput[]
    NOT?: ReservationScalarWhereWithAggregatesInput | ReservationScalarWhereWithAggregatesInput[]
    reservationId?: IntWithAggregatesFilter<"Reservation"> | number
    reservedAt?: DateTimeWithAggregatesFilter<"Reservation"> | Date | string
    expiresAt?: DateTimeWithAggregatesFilter<"Reservation"> | Date | string
    isActive?: BoolWithAggregatesFilter<"Reservation"> | boolean
    itemId?: IntWithAggregatesFilter<"Reservation"> | number
    patronId?: IntWithAggregatesFilter<"Reservation"> | number
  }

  export type FineWhereInput = {
    AND?: FineWhereInput | FineWhereInput[]
    OR?: FineWhereInput[]
    NOT?: FineWhereInput | FineWhereInput[]
    fineId?: IntFilter<"Fine"> | number
    amount?: FloatFilter<"Fine"> | number
    reason?: StringFilter<"Fine"> | string
    isPaid?: BoolFilter<"Fine"> | boolean
    paidAt?: DateTimeNullableFilter<"Fine"> | Date | string | null
    createdAt?: DateTimeFilter<"Fine"> | Date | string
    updatedAt?: DateTimeFilter<"Fine"> | Date | string
    patronId?: IntFilter<"Fine"> | number
    transactionId?: IntNullableFilter<"Fine"> | number | null
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
    transaction?: XOR<TransactionNullableScalarRelationFilter, TransactionWhereInput> | null
  }

  export type FineOrderByWithRelationInput = {
    fineId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    patronId?: SortOrder
    transactionId?: SortOrderInput | SortOrder
    patron?: PatronOrderByWithRelationInput
    transaction?: TransactionOrderByWithRelationInput
    _relevance?: FineOrderByRelevanceInput
  }

  export type FineWhereUniqueInput = Prisma.AtLeast<{
    fineId?: number
    AND?: FineWhereInput | FineWhereInput[]
    OR?: FineWhereInput[]
    NOT?: FineWhereInput | FineWhereInput[]
    amount?: FloatFilter<"Fine"> | number
    reason?: StringFilter<"Fine"> | string
    isPaid?: BoolFilter<"Fine"> | boolean
    paidAt?: DateTimeNullableFilter<"Fine"> | Date | string | null
    createdAt?: DateTimeFilter<"Fine"> | Date | string
    updatedAt?: DateTimeFilter<"Fine"> | Date | string
    patronId?: IntFilter<"Fine"> | number
    transactionId?: IntNullableFilter<"Fine"> | number | null
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
    transaction?: XOR<TransactionNullableScalarRelationFilter, TransactionWhereInput> | null
  }, "fineId">

  export type FineOrderByWithAggregationInput = {
    fineId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    patronId?: SortOrder
    transactionId?: SortOrderInput | SortOrder
    _count?: FineCountOrderByAggregateInput
    _avg?: FineAvgOrderByAggregateInput
    _max?: FineMaxOrderByAggregateInput
    _min?: FineMinOrderByAggregateInput
    _sum?: FineSumOrderByAggregateInput
  }

  export type FineScalarWhereWithAggregatesInput = {
    AND?: FineScalarWhereWithAggregatesInput | FineScalarWhereWithAggregatesInput[]
    OR?: FineScalarWhereWithAggregatesInput[]
    NOT?: FineScalarWhereWithAggregatesInput | FineScalarWhereWithAggregatesInput[]
    fineId?: IntWithAggregatesFilter<"Fine"> | number
    amount?: FloatWithAggregatesFilter<"Fine"> | number
    reason?: StringWithAggregatesFilter<"Fine"> | string
    isPaid?: BoolWithAggregatesFilter<"Fine"> | boolean
    paidAt?: DateTimeNullableWithAggregatesFilter<"Fine"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Fine"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Fine"> | Date | string
    patronId?: IntWithAggregatesFilter<"Fine"> | number
    transactionId?: IntNullableWithAggregatesFilter<"Fine"> | number | null
  }

  export type NotificationWhereInput = {
    AND?: NotificationWhereInput | NotificationWhereInput[]
    OR?: NotificationWhereInput[]
    NOT?: NotificationWhereInput | NotificationWhereInput[]
    notificationId?: IntFilter<"Notification"> | number
    title?: StringFilter<"Notification"> | string
    message?: StringFilter<"Notification"> | string
    type?: StringFilter<"Notification"> | string
    isRead?: BoolFilter<"Notification"> | boolean
    createdAt?: DateTimeFilter<"Notification"> | Date | string
    patronId?: IntFilter<"Notification"> | number
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }

  export type NotificationOrderByWithRelationInput = {
    notificationId?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
    patronId?: SortOrder
    patron?: PatronOrderByWithRelationInput
    _relevance?: NotificationOrderByRelevanceInput
  }

  export type NotificationWhereUniqueInput = Prisma.AtLeast<{
    notificationId?: number
    AND?: NotificationWhereInput | NotificationWhereInput[]
    OR?: NotificationWhereInput[]
    NOT?: NotificationWhereInput | NotificationWhereInput[]
    title?: StringFilter<"Notification"> | string
    message?: StringFilter<"Notification"> | string
    type?: StringFilter<"Notification"> | string
    isRead?: BoolFilter<"Notification"> | boolean
    createdAt?: DateTimeFilter<"Notification"> | Date | string
    patronId?: IntFilter<"Notification"> | number
    patron?: XOR<PatronScalarRelationFilter, PatronWhereInput>
  }, "notificationId">

  export type NotificationOrderByWithAggregationInput = {
    notificationId?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
    patronId?: SortOrder
    _count?: NotificationCountOrderByAggregateInput
    _avg?: NotificationAvgOrderByAggregateInput
    _max?: NotificationMaxOrderByAggregateInput
    _min?: NotificationMinOrderByAggregateInput
    _sum?: NotificationSumOrderByAggregateInput
  }

  export type NotificationScalarWhereWithAggregatesInput = {
    AND?: NotificationScalarWhereWithAggregatesInput | NotificationScalarWhereWithAggregatesInput[]
    OR?: NotificationScalarWhereWithAggregatesInput[]
    NOT?: NotificationScalarWhereWithAggregatesInput | NotificationScalarWhereWithAggregatesInput[]
    notificationId?: IntWithAggregatesFilter<"Notification"> | number
    title?: StringWithAggregatesFilter<"Notification"> | string
    message?: StringWithAggregatesFilter<"Notification"> | string
    type?: StringWithAggregatesFilter<"Notification"> | string
    isRead?: BoolWithAggregatesFilter<"Notification"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Notification"> | Date | string
    patronId?: IntWithAggregatesFilter<"Notification"> | number
  }

  export type LibrarySettingsWhereInput = {
    AND?: LibrarySettingsWhereInput | LibrarySettingsWhereInput[]
    OR?: LibrarySettingsWhereInput[]
    NOT?: LibrarySettingsWhereInput | LibrarySettingsWhereInput[]
    librarySettingsId?: IntFilter<"LibrarySettings"> | number
    borrowingLimit?: IntFilter<"LibrarySettings"> | number
    loanPeriodDays?: IntFilter<"LibrarySettings"> | number
    finePerDay?: FloatFilter<"LibrarySettings"> | number
    maxFineAmount?: FloatFilter<"LibrarySettings"> | number
    reservationExpiryDays?: IntFilter<"LibrarySettings"> | number
    libraryName?: StringFilter<"LibrarySettings"> | string
    libraryAddress?: StringNullableFilter<"LibrarySettings"> | string | null
    libraryPhone?: StringNullableFilter<"LibrarySettings"> | string | null
    libraryEmail?: StringNullableFilter<"LibrarySettings"> | string | null
    updatedAt?: DateTimeFilter<"LibrarySettings"> | Date | string
    updatedByAdminId?: IntNullableFilter<"LibrarySettings"> | number | null
    updatedBy?: XOR<AdminNullableScalarRelationFilter, AdminWhereInput> | null
  }

  export type LibrarySettingsOrderByWithRelationInput = {
    librarySettingsId?: SortOrder
    borrowingLimit?: SortOrder
    loanPeriodDays?: SortOrder
    finePerDay?: SortOrder
    maxFineAmount?: SortOrder
    reservationExpiryDays?: SortOrder
    libraryName?: SortOrder
    libraryAddress?: SortOrderInput | SortOrder
    libraryPhone?: SortOrderInput | SortOrder
    libraryEmail?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    updatedByAdminId?: SortOrderInput | SortOrder
    updatedBy?: AdminOrderByWithRelationInput
    _relevance?: LibrarySettingsOrderByRelevanceInput
  }

  export type LibrarySettingsWhereUniqueInput = Prisma.AtLeast<{
    librarySettingsId?: number
    AND?: LibrarySettingsWhereInput | LibrarySettingsWhereInput[]
    OR?: LibrarySettingsWhereInput[]
    NOT?: LibrarySettingsWhereInput | LibrarySettingsWhereInput[]
    borrowingLimit?: IntFilter<"LibrarySettings"> | number
    loanPeriodDays?: IntFilter<"LibrarySettings"> | number
    finePerDay?: FloatFilter<"LibrarySettings"> | number
    maxFineAmount?: FloatFilter<"LibrarySettings"> | number
    reservationExpiryDays?: IntFilter<"LibrarySettings"> | number
    libraryName?: StringFilter<"LibrarySettings"> | string
    libraryAddress?: StringNullableFilter<"LibrarySettings"> | string | null
    libraryPhone?: StringNullableFilter<"LibrarySettings"> | string | null
    libraryEmail?: StringNullableFilter<"LibrarySettings"> | string | null
    updatedAt?: DateTimeFilter<"LibrarySettings"> | Date | string
    updatedByAdminId?: IntNullableFilter<"LibrarySettings"> | number | null
    updatedBy?: XOR<AdminNullableScalarRelationFilter, AdminWhereInput> | null
  }, "librarySettingsId">

  export type LibrarySettingsOrderByWithAggregationInput = {
    librarySettingsId?: SortOrder
    borrowingLimit?: SortOrder
    loanPeriodDays?: SortOrder
    finePerDay?: SortOrder
    maxFineAmount?: SortOrder
    reservationExpiryDays?: SortOrder
    libraryName?: SortOrder
    libraryAddress?: SortOrderInput | SortOrder
    libraryPhone?: SortOrderInput | SortOrder
    libraryEmail?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    updatedByAdminId?: SortOrderInput | SortOrder
    _count?: LibrarySettingsCountOrderByAggregateInput
    _avg?: LibrarySettingsAvgOrderByAggregateInput
    _max?: LibrarySettingsMaxOrderByAggregateInput
    _min?: LibrarySettingsMinOrderByAggregateInput
    _sum?: LibrarySettingsSumOrderByAggregateInput
  }

  export type LibrarySettingsScalarWhereWithAggregatesInput = {
    AND?: LibrarySettingsScalarWhereWithAggregatesInput | LibrarySettingsScalarWhereWithAggregatesInput[]
    OR?: LibrarySettingsScalarWhereWithAggregatesInput[]
    NOT?: LibrarySettingsScalarWhereWithAggregatesInput | LibrarySettingsScalarWhereWithAggregatesInput[]
    librarySettingsId?: IntWithAggregatesFilter<"LibrarySettings"> | number
    borrowingLimit?: IntWithAggregatesFilter<"LibrarySettings"> | number
    loanPeriodDays?: IntWithAggregatesFilter<"LibrarySettings"> | number
    finePerDay?: FloatWithAggregatesFilter<"LibrarySettings"> | number
    maxFineAmount?: FloatWithAggregatesFilter<"LibrarySettings"> | number
    reservationExpiryDays?: IntWithAggregatesFilter<"LibrarySettings"> | number
    libraryName?: StringWithAggregatesFilter<"LibrarySettings"> | string
    libraryAddress?: StringNullableWithAggregatesFilter<"LibrarySettings"> | string | null
    libraryPhone?: StringNullableWithAggregatesFilter<"LibrarySettings"> | string | null
    libraryEmail?: StringNullableWithAggregatesFilter<"LibrarySettings"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"LibrarySettings"> | Date | string
    updatedByAdminId?: IntNullableWithAggregatesFilter<"LibrarySettings"> | number | null
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    auditId?: IntFilter<"AuditLog"> | number
    action?: StringFilter<"AuditLog"> | string
    tableName?: StringFilter<"AuditLog"> | string
    recordId?: IntNullableFilter<"AuditLog"> | number | null
    oldValues?: StringNullableFilter<"AuditLog"> | string | null
    newValues?: StringNullableFilter<"AuditLog"> | string | null
    userId?: IntNullableFilter<"AuditLog"> | number | null
    userType?: StringNullableFilter<"AuditLog"> | string | null
    ipAddress?: StringNullableFilter<"AuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type AuditLogOrderByWithRelationInput = {
    auditId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrderInput | SortOrder
    oldValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    userType?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _relevance?: AuditLogOrderByRelevanceInput
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    auditId?: number
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    action?: StringFilter<"AuditLog"> | string
    tableName?: StringFilter<"AuditLog"> | string
    recordId?: IntNullableFilter<"AuditLog"> | number | null
    oldValues?: StringNullableFilter<"AuditLog"> | string | null
    newValues?: StringNullableFilter<"AuditLog"> | string | null
    userId?: IntNullableFilter<"AuditLog"> | number | null
    userType?: StringNullableFilter<"AuditLog"> | string | null
    ipAddress?: StringNullableFilter<"AuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }, "auditId">

  export type AuditLogOrderByWithAggregationInput = {
    auditId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrderInput | SortOrder
    oldValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    userType?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _avg?: AuditLogAvgOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
    _sum?: AuditLogSumOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    auditId?: IntWithAggregatesFilter<"AuditLog"> | number
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    tableName?: StringWithAggregatesFilter<"AuditLog"> | string
    recordId?: IntNullableWithAggregatesFilter<"AuditLog"> | number | null
    oldValues?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    newValues?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    userId?: IntNullableWithAggregatesFilter<"AuditLog"> | number | null
    userType?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    ipAddress?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type PatronCreateInput = {
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionCreateNestedManyWithoutPatronInput
    reservations?: ReservationCreateNestedManyWithoutPatronInput
    fines?: FineCreateNestedManyWithoutPatronInput
    notifications?: NotificationCreateNestedManyWithoutPatronInput
  }

  export type PatronUncheckedCreateInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentUncheckedCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyUncheckedCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionUncheckedCreateNestedManyWithoutPatronInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutPatronInput
    fines?: FineUncheckedCreateNestedManyWithoutPatronInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutPatronInput
  }

  export type PatronUpdateInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUpdateManyWithoutPatronNestedInput
    fines?: FineUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUpdateManyWithoutPatronNestedInput
  }

  export type PatronUncheckedUpdateInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUncheckedUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUncheckedUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUncheckedUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutPatronNestedInput
    fines?: FineUncheckedUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutPatronNestedInput
  }

  export type PatronCreateManyInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
  }

  export type PatronUpdateManyMutationInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PatronUncheckedUpdateManyInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminCreateInput = {
    adminEmail: string
    adminPassword: string
    adminFirstName: string
    adminLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedSettings?: LibrarySettingsCreateNestedManyWithoutUpdatedByInput
  }

  export type AdminUncheckedCreateInput = {
    adminId?: number
    adminEmail: string
    adminPassword: string
    adminFirstName: string
    adminLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedSettings?: LibrarySettingsUncheckedCreateNestedManyWithoutUpdatedByInput
  }

  export type AdminUpdateInput = {
    adminEmail?: StringFieldUpdateOperationsInput | string
    adminPassword?: StringFieldUpdateOperationsInput | string
    adminFirstName?: StringFieldUpdateOperationsInput | string
    adminLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedSettings?: LibrarySettingsUpdateManyWithoutUpdatedByNestedInput
  }

  export type AdminUncheckedUpdateInput = {
    adminId?: IntFieldUpdateOperationsInput | number
    adminEmail?: StringFieldUpdateOperationsInput | string
    adminPassword?: StringFieldUpdateOperationsInput | string
    adminFirstName?: StringFieldUpdateOperationsInput | string
    adminLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedSettings?: LibrarySettingsUncheckedUpdateManyWithoutUpdatedByNestedInput
  }

  export type AdminCreateManyInput = {
    adminId?: number
    adminEmail: string
    adminPassword: string
    adminFirstName: string
    adminLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUpdateManyMutationInput = {
    adminEmail?: StringFieldUpdateOperationsInput | string
    adminPassword?: StringFieldUpdateOperationsInput | string
    adminFirstName?: StringFieldUpdateOperationsInput | string
    adminLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUncheckedUpdateManyInput = {
    adminId?: IntFieldUpdateOperationsInput | number
    adminEmail?: StringFieldUpdateOperationsInput | string
    adminPassword?: StringFieldUpdateOperationsInput | string
    adminFirstName?: StringFieldUpdateOperationsInput | string
    adminLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibrarianCreateInput = {
    librarianEmail: string
    librarianPassword: string
    librarianFirstName: string
    librarianLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    processedTransactions?: TransactionCreateNestedManyWithoutProcessedByInput
  }

  export type LibrarianUncheckedCreateInput = {
    librarianId?: number
    librarianEmail: string
    librarianPassword: string
    librarianFirstName: string
    librarianLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    processedTransactions?: TransactionUncheckedCreateNestedManyWithoutProcessedByInput
  }

  export type LibrarianUpdateInput = {
    librarianEmail?: StringFieldUpdateOperationsInput | string
    librarianPassword?: StringFieldUpdateOperationsInput | string
    librarianFirstName?: StringFieldUpdateOperationsInput | string
    librarianLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedTransactions?: TransactionUpdateManyWithoutProcessedByNestedInput
  }

  export type LibrarianUncheckedUpdateInput = {
    librarianId?: IntFieldUpdateOperationsInput | number
    librarianEmail?: StringFieldUpdateOperationsInput | string
    librarianPassword?: StringFieldUpdateOperationsInput | string
    librarianFirstName?: StringFieldUpdateOperationsInput | string
    librarianLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedTransactions?: TransactionUncheckedUpdateManyWithoutProcessedByNestedInput
  }

  export type LibrarianCreateManyInput = {
    librarianId?: number
    librarianEmail: string
    librarianPassword: string
    librarianFirstName: string
    librarianLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LibrarianUpdateManyMutationInput = {
    librarianEmail?: StringFieldUpdateOperationsInput | string
    librarianPassword?: StringFieldUpdateOperationsInput | string
    librarianFirstName?: StringFieldUpdateOperationsInput | string
    librarianLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibrarianUncheckedUpdateManyInput = {
    librarianId?: IntFieldUpdateOperationsInput | number
    librarianEmail?: StringFieldUpdateOperationsInput | string
    librarianPassword?: StringFieldUpdateOperationsInput | string
    librarianFirstName?: StringFieldUpdateOperationsInput | string
    librarianLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentCreateInput = {
    studentDepartment?: string | null
    studentSemester?: number | null
    studentRollNo?: number | null
    studentEnrollmentNumber?: number | null
    studentProfileImage?: string | null
    studentYear?: number | null
    patron: PatronCreateNestedOneWithoutStudentProfileInput
  }

  export type StudentUncheckedCreateInput = {
    studentId?: number
    studentDepartment?: string | null
    studentSemester?: number | null
    studentRollNo?: number | null
    studentEnrollmentNumber?: number | null
    studentProfileImage?: string | null
    studentYear?: number | null
    patronId: number
  }

  export type StudentUpdateInput = {
    studentDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    studentSemester?: NullableIntFieldUpdateOperationsInput | number | null
    studentRollNo?: NullableIntFieldUpdateOperationsInput | number | null
    studentEnrollmentNumber?: NullableIntFieldUpdateOperationsInput | number | null
    studentProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    studentYear?: NullableIntFieldUpdateOperationsInput | number | null
    patron?: PatronUpdateOneRequiredWithoutStudentProfileNestedInput
  }

  export type StudentUncheckedUpdateInput = {
    studentId?: IntFieldUpdateOperationsInput | number
    studentDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    studentSemester?: NullableIntFieldUpdateOperationsInput | number | null
    studentRollNo?: NullableIntFieldUpdateOperationsInput | number | null
    studentEnrollmentNumber?: NullableIntFieldUpdateOperationsInput | number | null
    studentProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    studentYear?: NullableIntFieldUpdateOperationsInput | number | null
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type StudentCreateManyInput = {
    studentId?: number
    studentDepartment?: string | null
    studentSemester?: number | null
    studentRollNo?: number | null
    studentEnrollmentNumber?: number | null
    studentProfileImage?: string | null
    studentYear?: number | null
    patronId: number
  }

  export type StudentUpdateManyMutationInput = {
    studentDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    studentSemester?: NullableIntFieldUpdateOperationsInput | number | null
    studentRollNo?: NullableIntFieldUpdateOperationsInput | number | null
    studentEnrollmentNumber?: NullableIntFieldUpdateOperationsInput | number | null
    studentProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    studentYear?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type StudentUncheckedUpdateManyInput = {
    studentId?: IntFieldUpdateOperationsInput | number
    studentDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    studentSemester?: NullableIntFieldUpdateOperationsInput | number | null
    studentRollNo?: NullableIntFieldUpdateOperationsInput | number | null
    studentEnrollmentNumber?: NullableIntFieldUpdateOperationsInput | number | null
    studentProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    studentYear?: NullableIntFieldUpdateOperationsInput | number | null
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type FacultyCreateInput = {
    facultyDepartment?: string | null
    facultyProfileImage?: string | null
    facultyDesignation?: string | null
    patron: PatronCreateNestedOneWithoutFacultyProfileInput
  }

  export type FacultyUncheckedCreateInput = {
    facultyId?: number
    facultyDepartment?: string | null
    facultyProfileImage?: string | null
    facultyDesignation?: string | null
    patronId: number
  }

  export type FacultyUpdateInput = {
    facultyDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    facultyProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    facultyDesignation?: NullableStringFieldUpdateOperationsInput | string | null
    patron?: PatronUpdateOneRequiredWithoutFacultyProfileNestedInput
  }

  export type FacultyUncheckedUpdateInput = {
    facultyId?: IntFieldUpdateOperationsInput | number
    facultyDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    facultyProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    facultyDesignation?: NullableStringFieldUpdateOperationsInput | string | null
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type FacultyCreateManyInput = {
    facultyId?: number
    facultyDepartment?: string | null
    facultyProfileImage?: string | null
    facultyDesignation?: string | null
    patronId: number
  }

  export type FacultyUpdateManyMutationInput = {
    facultyDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    facultyProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    facultyDesignation?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FacultyUncheckedUpdateManyInput = {
    facultyId?: IntFieldUpdateOperationsInput | number
    facultyDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    facultyProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    facultyDesignation?: NullableStringFieldUpdateOperationsInput | string | null
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type CategoryCreateInput = {
    categoryName: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: ItemCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateInput = {
    categoryId?: number
    categoryName: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: ItemUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUpdateInput = {
    categoryName?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: ItemUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateInput = {
    categoryId?: IntFieldUpdateOperationsInput | number
    categoryName?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: ItemUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryCreateManyInput = {
    categoryId?: number
    categoryName: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUpdateManyMutationInput = {
    categoryName?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUncheckedUpdateManyInput = {
    categoryId?: IntFieldUpdateOperationsInput | number
    categoryName?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemCreateInput = {
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    category?: CategoryCreateNestedOneWithoutItemsInput
    transactions?: TransactionCreateNestedManyWithoutItemInput
    reservations?: ReservationCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateInput = {
    itemId?: number
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId?: number | null
    transactions?: TransactionUncheckedCreateNestedManyWithoutItemInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: CategoryUpdateOneWithoutItemsNestedInput
    transactions?: TransactionUpdateManyWithoutItemNestedInput
    reservations?: ReservationUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateInput = {
    itemId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: NullableIntFieldUpdateOperationsInput | number | null
    transactions?: TransactionUncheckedUpdateManyWithoutItemNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutItemNestedInput
  }

  export type ItemCreateManyInput = {
    itemId?: number
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId?: number | null
  }

  export type ItemUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemUncheckedUpdateManyInput = {
    itemId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type TransactionCreateInput = {
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    item: ItemCreateNestedOneWithoutTransactionsInput
    patron: PatronCreateNestedOneWithoutBorrowedItemsInput
    processedBy?: LibrarianCreateNestedOneWithoutProcessedTransactionsInput
    fines?: FineCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUncheckedCreateInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    itemId: number
    patronId: number
    processedById?: number | null
    fines?: FineUncheckedCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUpdateInput = {
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    item?: ItemUpdateOneRequiredWithoutTransactionsNestedInput
    patron?: PatronUpdateOneRequiredWithoutBorrowedItemsNestedInput
    processedBy?: LibrarianUpdateOneWithoutProcessedTransactionsNestedInput
    fines?: FineUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    itemId?: IntFieldUpdateOperationsInput | number
    patronId?: IntFieldUpdateOperationsInput | number
    processedById?: NullableIntFieldUpdateOperationsInput | number | null
    fines?: FineUncheckedUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionCreateManyInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    itemId: number
    patronId: number
    processedById?: number | null
  }

  export type TransactionUpdateManyMutationInput = {
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TransactionUncheckedUpdateManyInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    itemId?: IntFieldUpdateOperationsInput | number
    patronId?: IntFieldUpdateOperationsInput | number
    processedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReservationCreateInput = {
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    item: ItemCreateNestedOneWithoutReservationsInput
    patron: PatronCreateNestedOneWithoutReservationsInput
  }

  export type ReservationUncheckedCreateInput = {
    reservationId?: number
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    itemId: number
    patronId: number
  }

  export type ReservationUpdateInput = {
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    item?: ItemUpdateOneRequiredWithoutReservationsNestedInput
    patron?: PatronUpdateOneRequiredWithoutReservationsNestedInput
  }

  export type ReservationUncheckedUpdateInput = {
    reservationId?: IntFieldUpdateOperationsInput | number
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    itemId?: IntFieldUpdateOperationsInput | number
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type ReservationCreateManyInput = {
    reservationId?: number
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    itemId: number
    patronId: number
  }

  export type ReservationUpdateManyMutationInput = {
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ReservationUncheckedUpdateManyInput = {
    reservationId?: IntFieldUpdateOperationsInput | number
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    itemId?: IntFieldUpdateOperationsInput | number
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type FineCreateInput = {
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    patron: PatronCreateNestedOneWithoutFinesInput
    transaction?: TransactionCreateNestedOneWithoutFinesInput
  }

  export type FineUncheckedCreateInput = {
    fineId?: number
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    patronId: number
    transactionId?: number | null
  }

  export type FineUpdateInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patron?: PatronUpdateOneRequiredWithoutFinesNestedInput
    transaction?: TransactionUpdateOneWithoutFinesNestedInput
  }

  export type FineUncheckedUpdateInput = {
    fineId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronId?: IntFieldUpdateOperationsInput | number
    transactionId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type FineCreateManyInput = {
    fineId?: number
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    patronId: number
    transactionId?: number | null
  }

  export type FineUpdateManyMutationInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FineUncheckedUpdateManyInput = {
    fineId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronId?: IntFieldUpdateOperationsInput | number
    transactionId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type NotificationCreateInput = {
    title: string
    message: string
    type: string
    isRead?: boolean
    createdAt?: Date | string
    patron: PatronCreateNestedOneWithoutNotificationsInput
  }

  export type NotificationUncheckedCreateInput = {
    notificationId?: number
    title: string
    message: string
    type: string
    isRead?: boolean
    createdAt?: Date | string
    patronId: number
  }

  export type NotificationUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patron?: PatronUpdateOneRequiredWithoutNotificationsNestedInput
  }

  export type NotificationUncheckedUpdateInput = {
    notificationId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type NotificationCreateManyInput = {
    notificationId?: number
    title: string
    message: string
    type: string
    isRead?: boolean
    createdAt?: Date | string
    patronId: number
  }

  export type NotificationUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NotificationUncheckedUpdateManyInput = {
    notificationId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type LibrarySettingsCreateInput = {
    librarySettingsId?: number
    borrowingLimit?: number
    loanPeriodDays?: number
    finePerDay?: number
    maxFineAmount?: number
    reservationExpiryDays?: number
    libraryName?: string
    libraryAddress?: string | null
    libraryPhone?: string | null
    libraryEmail?: string | null
    updatedAt?: Date | string
    updatedBy?: AdminCreateNestedOneWithoutUpdatedSettingsInput
  }

  export type LibrarySettingsUncheckedCreateInput = {
    librarySettingsId?: number
    borrowingLimit?: number
    loanPeriodDays?: number
    finePerDay?: number
    maxFineAmount?: number
    reservationExpiryDays?: number
    libraryName?: string
    libraryAddress?: string | null
    libraryPhone?: string | null
    libraryEmail?: string | null
    updatedAt?: Date | string
    updatedByAdminId?: number | null
  }

  export type LibrarySettingsUpdateInput = {
    librarySettingsId?: IntFieldUpdateOperationsInput | number
    borrowingLimit?: IntFieldUpdateOperationsInput | number
    loanPeriodDays?: IntFieldUpdateOperationsInput | number
    finePerDay?: FloatFieldUpdateOperationsInput | number
    maxFineAmount?: FloatFieldUpdateOperationsInput | number
    reservationExpiryDays?: IntFieldUpdateOperationsInput | number
    libraryName?: StringFieldUpdateOperationsInput | string
    libraryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    libraryPhone?: NullableStringFieldUpdateOperationsInput | string | null
    libraryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedBy?: AdminUpdateOneWithoutUpdatedSettingsNestedInput
  }

  export type LibrarySettingsUncheckedUpdateInput = {
    librarySettingsId?: IntFieldUpdateOperationsInput | number
    borrowingLimit?: IntFieldUpdateOperationsInput | number
    loanPeriodDays?: IntFieldUpdateOperationsInput | number
    finePerDay?: FloatFieldUpdateOperationsInput | number
    maxFineAmount?: FloatFieldUpdateOperationsInput | number
    reservationExpiryDays?: IntFieldUpdateOperationsInput | number
    libraryName?: StringFieldUpdateOperationsInput | string
    libraryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    libraryPhone?: NullableStringFieldUpdateOperationsInput | string | null
    libraryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedByAdminId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type LibrarySettingsCreateManyInput = {
    librarySettingsId?: number
    borrowingLimit?: number
    loanPeriodDays?: number
    finePerDay?: number
    maxFineAmount?: number
    reservationExpiryDays?: number
    libraryName?: string
    libraryAddress?: string | null
    libraryPhone?: string | null
    libraryEmail?: string | null
    updatedAt?: Date | string
    updatedByAdminId?: number | null
  }

  export type LibrarySettingsUpdateManyMutationInput = {
    librarySettingsId?: IntFieldUpdateOperationsInput | number
    borrowingLimit?: IntFieldUpdateOperationsInput | number
    loanPeriodDays?: IntFieldUpdateOperationsInput | number
    finePerDay?: FloatFieldUpdateOperationsInput | number
    maxFineAmount?: FloatFieldUpdateOperationsInput | number
    reservationExpiryDays?: IntFieldUpdateOperationsInput | number
    libraryName?: StringFieldUpdateOperationsInput | string
    libraryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    libraryPhone?: NullableStringFieldUpdateOperationsInput | string | null
    libraryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibrarySettingsUncheckedUpdateManyInput = {
    librarySettingsId?: IntFieldUpdateOperationsInput | number
    borrowingLimit?: IntFieldUpdateOperationsInput | number
    loanPeriodDays?: IntFieldUpdateOperationsInput | number
    finePerDay?: FloatFieldUpdateOperationsInput | number
    maxFineAmount?: FloatFieldUpdateOperationsInput | number
    reservationExpiryDays?: IntFieldUpdateOperationsInput | number
    libraryName?: StringFieldUpdateOperationsInput | string
    libraryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    libraryPhone?: NullableStringFieldUpdateOperationsInput | string | null
    libraryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedByAdminId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AuditLogCreateInput = {
    action: string
    tableName: string
    recordId?: number | null
    oldValues?: string | null
    newValues?: string | null
    userId?: number | null
    userType?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateInput = {
    auditId?: number
    action: string
    tableName: string
    recordId?: number | null
    oldValues?: string | null
    newValues?: string | null
    userId?: number | null
    userType?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: NullableIntFieldUpdateOperationsInput | number | null
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    userType?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateInput = {
    auditId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: NullableIntFieldUpdateOperationsInput | number | null
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    userType?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    auditId?: number
    action: string
    tableName: string
    recordId?: number | null
    oldValues?: string | null
    newValues?: string | null
    userId?: number | null
    userType?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: NullableIntFieldUpdateOperationsInput | number | null
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    userType?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    auditId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: NullableIntFieldUpdateOperationsInput | number | null
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    userType?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StudentNullableScalarRelationFilter = {
    is?: StudentWhereInput | null
    isNot?: StudentWhereInput | null
  }

  export type FacultyNullableScalarRelationFilter = {
    is?: FacultyWhereInput | null
    isNot?: FacultyWhereInput | null
  }

  export type TransactionListRelationFilter = {
    every?: TransactionWhereInput
    some?: TransactionWhereInput
    none?: TransactionWhereInput
  }

  export type ReservationListRelationFilter = {
    every?: ReservationWhereInput
    some?: ReservationWhereInput
    none?: ReservationWhereInput
  }

  export type FineListRelationFilter = {
    every?: FineWhereInput
    some?: FineWhereInput
    none?: FineWhereInput
  }

  export type NotificationListRelationFilter = {
    every?: NotificationWhereInput
    some?: NotificationWhereInput
    none?: NotificationWhereInput
  }

  export type TransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ReservationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FineOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NotificationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PatronOrderByRelevanceInput = {
    fields: PatronOrderByRelevanceFieldEnum | PatronOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type PatronCountOrderByAggregateInput = {
    patronId?: SortOrder
    patronEmail?: SortOrder
    patronPassword?: SortOrder
    patronFirstName?: SortOrder
    patronLastName?: SortOrder
    isStudent?: SortOrder
    isFaculty?: SortOrder
    isActive?: SortOrder
    patronCreatedAt?: SortOrder
    patronUpdatedAt?: SortOrder
  }

  export type PatronAvgOrderByAggregateInput = {
    patronId?: SortOrder
  }

  export type PatronMaxOrderByAggregateInput = {
    patronId?: SortOrder
    patronEmail?: SortOrder
    patronPassword?: SortOrder
    patronFirstName?: SortOrder
    patronLastName?: SortOrder
    isStudent?: SortOrder
    isFaculty?: SortOrder
    isActive?: SortOrder
    patronCreatedAt?: SortOrder
    patronUpdatedAt?: SortOrder
  }

  export type PatronMinOrderByAggregateInput = {
    patronId?: SortOrder
    patronEmail?: SortOrder
    patronPassword?: SortOrder
    patronFirstName?: SortOrder
    patronLastName?: SortOrder
    isStudent?: SortOrder
    isFaculty?: SortOrder
    isActive?: SortOrder
    patronCreatedAt?: SortOrder
    patronUpdatedAt?: SortOrder
  }

  export type PatronSumOrderByAggregateInput = {
    patronId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type LibrarySettingsListRelationFilter = {
    every?: LibrarySettingsWhereInput
    some?: LibrarySettingsWhereInput
    none?: LibrarySettingsWhereInput
  }

  export type LibrarySettingsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AdminOrderByRelevanceInput = {
    fields: AdminOrderByRelevanceFieldEnum | AdminOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AdminCountOrderByAggregateInput = {
    adminId?: SortOrder
    adminEmail?: SortOrder
    adminPassword?: SortOrder
    adminFirstName?: SortOrder
    adminLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminAvgOrderByAggregateInput = {
    adminId?: SortOrder
  }

  export type AdminMaxOrderByAggregateInput = {
    adminId?: SortOrder
    adminEmail?: SortOrder
    adminPassword?: SortOrder
    adminFirstName?: SortOrder
    adminLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminMinOrderByAggregateInput = {
    adminId?: SortOrder
    adminEmail?: SortOrder
    adminPassword?: SortOrder
    adminFirstName?: SortOrder
    adminLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AdminSumOrderByAggregateInput = {
    adminId?: SortOrder
  }

  export type LibrarianOrderByRelevanceInput = {
    fields: LibrarianOrderByRelevanceFieldEnum | LibrarianOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type LibrarianCountOrderByAggregateInput = {
    librarianId?: SortOrder
    librarianEmail?: SortOrder
    librarianPassword?: SortOrder
    librarianFirstName?: SortOrder
    librarianLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LibrarianAvgOrderByAggregateInput = {
    librarianId?: SortOrder
  }

  export type LibrarianMaxOrderByAggregateInput = {
    librarianId?: SortOrder
    librarianEmail?: SortOrder
    librarianPassword?: SortOrder
    librarianFirstName?: SortOrder
    librarianLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LibrarianMinOrderByAggregateInput = {
    librarianId?: SortOrder
    librarianEmail?: SortOrder
    librarianPassword?: SortOrder
    librarianFirstName?: SortOrder
    librarianLastName?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LibrarianSumOrderByAggregateInput = {
    librarianId?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type PatronScalarRelationFilter = {
    is?: PatronWhereInput
    isNot?: PatronWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type StudentOrderByRelevanceInput = {
    fields: StudentOrderByRelevanceFieldEnum | StudentOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type StudentCountOrderByAggregateInput = {
    studentId?: SortOrder
    studentDepartment?: SortOrder
    studentSemester?: SortOrder
    studentRollNo?: SortOrder
    studentEnrollmentNumber?: SortOrder
    studentProfileImage?: SortOrder
    studentYear?: SortOrder
    patronId?: SortOrder
  }

  export type StudentAvgOrderByAggregateInput = {
    studentId?: SortOrder
    studentSemester?: SortOrder
    studentRollNo?: SortOrder
    studentEnrollmentNumber?: SortOrder
    studentYear?: SortOrder
    patronId?: SortOrder
  }

  export type StudentMaxOrderByAggregateInput = {
    studentId?: SortOrder
    studentDepartment?: SortOrder
    studentSemester?: SortOrder
    studentRollNo?: SortOrder
    studentEnrollmentNumber?: SortOrder
    studentProfileImage?: SortOrder
    studentYear?: SortOrder
    patronId?: SortOrder
  }

  export type StudentMinOrderByAggregateInput = {
    studentId?: SortOrder
    studentDepartment?: SortOrder
    studentSemester?: SortOrder
    studentRollNo?: SortOrder
    studentEnrollmentNumber?: SortOrder
    studentProfileImage?: SortOrder
    studentYear?: SortOrder
    patronId?: SortOrder
  }

  export type StudentSumOrderByAggregateInput = {
    studentId?: SortOrder
    studentSemester?: SortOrder
    studentRollNo?: SortOrder
    studentEnrollmentNumber?: SortOrder
    studentYear?: SortOrder
    patronId?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type FacultyOrderByRelevanceInput = {
    fields: FacultyOrderByRelevanceFieldEnum | FacultyOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type FacultyCountOrderByAggregateInput = {
    facultyId?: SortOrder
    facultyDepartment?: SortOrder
    facultyProfileImage?: SortOrder
    facultyDesignation?: SortOrder
    patronId?: SortOrder
  }

  export type FacultyAvgOrderByAggregateInput = {
    facultyId?: SortOrder
    patronId?: SortOrder
  }

  export type FacultyMaxOrderByAggregateInput = {
    facultyId?: SortOrder
    facultyDepartment?: SortOrder
    facultyProfileImage?: SortOrder
    facultyDesignation?: SortOrder
    patronId?: SortOrder
  }

  export type FacultyMinOrderByAggregateInput = {
    facultyId?: SortOrder
    facultyDepartment?: SortOrder
    facultyProfileImage?: SortOrder
    facultyDesignation?: SortOrder
    patronId?: SortOrder
  }

  export type FacultySumOrderByAggregateInput = {
    facultyId?: SortOrder
    patronId?: SortOrder
  }

  export type ItemListRelationFilter = {
    every?: ItemWhereInput
    some?: ItemWhereInput
    none?: ItemWhereInput
  }

  export type ItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CategoryOrderByRelevanceInput = {
    fields: CategoryOrderByRelevanceFieldEnum | CategoryOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type CategoryCountOrderByAggregateInput = {
    categoryId?: SortOrder
    categoryName?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategoryAvgOrderByAggregateInput = {
    categoryId?: SortOrder
  }

  export type CategoryMaxOrderByAggregateInput = {
    categoryId?: SortOrder
    categoryName?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategoryMinOrderByAggregateInput = {
    categoryId?: SortOrder
    categoryName?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategorySumOrderByAggregateInput = {
    categoryId?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type CategoryNullableScalarRelationFilter = {
    is?: CategoryWhereInput | null
    isNot?: CategoryWhereInput | null
  }

  export type ItemOrderByRelevanceInput = {
    fields: ItemOrderByRelevanceFieldEnum | ItemOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ItemCountOrderByAggregateInput = {
    itemId?: SortOrder
    title?: SortOrder
    author?: SortOrder
    isbn?: SortOrder
    subject?: SortOrder
    keywords?: SortOrder
    itemType?: SortOrder
    price?: SortOrder
    imageUrl?: SortOrder
    totalCopies?: SortOrder
    availableCopies?: SortOrder
    isVisible?: SortOrder
    description?: SortOrder
    publicationYear?: SortOrder
    publisher?: SortOrder
    language?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
  }

  export type ItemAvgOrderByAggregateInput = {
    itemId?: SortOrder
    price?: SortOrder
    totalCopies?: SortOrder
    availableCopies?: SortOrder
    publicationYear?: SortOrder
    categoryId?: SortOrder
  }

  export type ItemMaxOrderByAggregateInput = {
    itemId?: SortOrder
    title?: SortOrder
    author?: SortOrder
    isbn?: SortOrder
    subject?: SortOrder
    keywords?: SortOrder
    itemType?: SortOrder
    price?: SortOrder
    imageUrl?: SortOrder
    totalCopies?: SortOrder
    availableCopies?: SortOrder
    isVisible?: SortOrder
    description?: SortOrder
    publicationYear?: SortOrder
    publisher?: SortOrder
    language?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
  }

  export type ItemMinOrderByAggregateInput = {
    itemId?: SortOrder
    title?: SortOrder
    author?: SortOrder
    isbn?: SortOrder
    subject?: SortOrder
    keywords?: SortOrder
    itemType?: SortOrder
    price?: SortOrder
    imageUrl?: SortOrder
    totalCopies?: SortOrder
    availableCopies?: SortOrder
    isVisible?: SortOrder
    description?: SortOrder
    publicationYear?: SortOrder
    publisher?: SortOrder
    language?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
  }

  export type ItemSumOrderByAggregateInput = {
    itemId?: SortOrder
    price?: SortOrder
    totalCopies?: SortOrder
    availableCopies?: SortOrder
    publicationYear?: SortOrder
    categoryId?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type ItemScalarRelationFilter = {
    is?: ItemWhereInput
    isNot?: ItemWhereInput
  }

  export type LibrarianNullableScalarRelationFilter = {
    is?: LibrarianWhereInput | null
    isNot?: LibrarianWhereInput | null
  }

  export type TransactionOrderByRelevanceInput = {
    fields: TransactionOrderByRelevanceFieldEnum | TransactionOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type TransactionCountOrderByAggregateInput = {
    transactionId?: SortOrder
    borrowedAt?: SortOrder
    returnedAt?: SortOrder
    dueDate?: SortOrder
    isReturned?: SortOrder
    finePaid?: SortOrder
    notes?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    processedById?: SortOrder
  }

  export type TransactionAvgOrderByAggregateInput = {
    transactionId?: SortOrder
    finePaid?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    processedById?: SortOrder
  }

  export type TransactionMaxOrderByAggregateInput = {
    transactionId?: SortOrder
    borrowedAt?: SortOrder
    returnedAt?: SortOrder
    dueDate?: SortOrder
    isReturned?: SortOrder
    finePaid?: SortOrder
    notes?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    processedById?: SortOrder
  }

  export type TransactionMinOrderByAggregateInput = {
    transactionId?: SortOrder
    borrowedAt?: SortOrder
    returnedAt?: SortOrder
    dueDate?: SortOrder
    isReturned?: SortOrder
    finePaid?: SortOrder
    notes?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    processedById?: SortOrder
  }

  export type TransactionSumOrderByAggregateInput = {
    transactionId?: SortOrder
    finePaid?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
    processedById?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type ReservationItemIdPatronIdCompoundUniqueInput = {
    itemId: number
    patronId: number
  }

  export type ReservationCountOrderByAggregateInput = {
    reservationId?: SortOrder
    reservedAt?: SortOrder
    expiresAt?: SortOrder
    isActive?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
  }

  export type ReservationAvgOrderByAggregateInput = {
    reservationId?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
  }

  export type ReservationMaxOrderByAggregateInput = {
    reservationId?: SortOrder
    reservedAt?: SortOrder
    expiresAt?: SortOrder
    isActive?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
  }

  export type ReservationMinOrderByAggregateInput = {
    reservationId?: SortOrder
    reservedAt?: SortOrder
    expiresAt?: SortOrder
    isActive?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
  }

  export type ReservationSumOrderByAggregateInput = {
    reservationId?: SortOrder
    itemId?: SortOrder
    patronId?: SortOrder
  }

  export type TransactionNullableScalarRelationFilter = {
    is?: TransactionWhereInput | null
    isNot?: TransactionWhereInput | null
  }

  export type FineOrderByRelevanceInput = {
    fields: FineOrderByRelevanceFieldEnum | FineOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type FineCountOrderByAggregateInput = {
    fineId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    patronId?: SortOrder
    transactionId?: SortOrder
  }

  export type FineAvgOrderByAggregateInput = {
    fineId?: SortOrder
    amount?: SortOrder
    patronId?: SortOrder
    transactionId?: SortOrder
  }

  export type FineMaxOrderByAggregateInput = {
    fineId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    patronId?: SortOrder
    transactionId?: SortOrder
  }

  export type FineMinOrderByAggregateInput = {
    fineId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    patronId?: SortOrder
    transactionId?: SortOrder
  }

  export type FineSumOrderByAggregateInput = {
    fineId?: SortOrder
    amount?: SortOrder
    patronId?: SortOrder
    transactionId?: SortOrder
  }

  export type NotificationOrderByRelevanceInput = {
    fields: NotificationOrderByRelevanceFieldEnum | NotificationOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type NotificationCountOrderByAggregateInput = {
    notificationId?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
    patronId?: SortOrder
  }

  export type NotificationAvgOrderByAggregateInput = {
    notificationId?: SortOrder
    patronId?: SortOrder
  }

  export type NotificationMaxOrderByAggregateInput = {
    notificationId?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
    patronId?: SortOrder
  }

  export type NotificationMinOrderByAggregateInput = {
    notificationId?: SortOrder
    title?: SortOrder
    message?: SortOrder
    type?: SortOrder
    isRead?: SortOrder
    createdAt?: SortOrder
    patronId?: SortOrder
  }

  export type NotificationSumOrderByAggregateInput = {
    notificationId?: SortOrder
    patronId?: SortOrder
  }

  export type AdminNullableScalarRelationFilter = {
    is?: AdminWhereInput | null
    isNot?: AdminWhereInput | null
  }

  export type LibrarySettingsOrderByRelevanceInput = {
    fields: LibrarySettingsOrderByRelevanceFieldEnum | LibrarySettingsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type LibrarySettingsCountOrderByAggregateInput = {
    librarySettingsId?: SortOrder
    borrowingLimit?: SortOrder
    loanPeriodDays?: SortOrder
    finePerDay?: SortOrder
    maxFineAmount?: SortOrder
    reservationExpiryDays?: SortOrder
    libraryName?: SortOrder
    libraryAddress?: SortOrder
    libraryPhone?: SortOrder
    libraryEmail?: SortOrder
    updatedAt?: SortOrder
    updatedByAdminId?: SortOrder
  }

  export type LibrarySettingsAvgOrderByAggregateInput = {
    librarySettingsId?: SortOrder
    borrowingLimit?: SortOrder
    loanPeriodDays?: SortOrder
    finePerDay?: SortOrder
    maxFineAmount?: SortOrder
    reservationExpiryDays?: SortOrder
    updatedByAdminId?: SortOrder
  }

  export type LibrarySettingsMaxOrderByAggregateInput = {
    librarySettingsId?: SortOrder
    borrowingLimit?: SortOrder
    loanPeriodDays?: SortOrder
    finePerDay?: SortOrder
    maxFineAmount?: SortOrder
    reservationExpiryDays?: SortOrder
    libraryName?: SortOrder
    libraryAddress?: SortOrder
    libraryPhone?: SortOrder
    libraryEmail?: SortOrder
    updatedAt?: SortOrder
    updatedByAdminId?: SortOrder
  }

  export type LibrarySettingsMinOrderByAggregateInput = {
    librarySettingsId?: SortOrder
    borrowingLimit?: SortOrder
    loanPeriodDays?: SortOrder
    finePerDay?: SortOrder
    maxFineAmount?: SortOrder
    reservationExpiryDays?: SortOrder
    libraryName?: SortOrder
    libraryAddress?: SortOrder
    libraryPhone?: SortOrder
    libraryEmail?: SortOrder
    updatedAt?: SortOrder
    updatedByAdminId?: SortOrder
  }

  export type LibrarySettingsSumOrderByAggregateInput = {
    librarySettingsId?: SortOrder
    borrowingLimit?: SortOrder
    loanPeriodDays?: SortOrder
    finePerDay?: SortOrder
    maxFineAmount?: SortOrder
    reservationExpiryDays?: SortOrder
    updatedByAdminId?: SortOrder
  }

  export type AuditLogOrderByRelevanceInput = {
    fields: AuditLogOrderByRelevanceFieldEnum | AuditLogOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AuditLogCountOrderByAggregateInput = {
    auditId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    oldValues?: SortOrder
    newValues?: SortOrder
    userId?: SortOrder
    userType?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogAvgOrderByAggregateInput = {
    auditId?: SortOrder
    recordId?: SortOrder
    userId?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    auditId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    oldValues?: SortOrder
    newValues?: SortOrder
    userId?: SortOrder
    userType?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    auditId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    oldValues?: SortOrder
    newValues?: SortOrder
    userId?: SortOrder
    userType?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogSumOrderByAggregateInput = {
    auditId?: SortOrder
    recordId?: SortOrder
    userId?: SortOrder
  }

  export type StudentCreateNestedOneWithoutPatronInput = {
    create?: XOR<StudentCreateWithoutPatronInput, StudentUncheckedCreateWithoutPatronInput>
    connectOrCreate?: StudentCreateOrConnectWithoutPatronInput
    connect?: StudentWhereUniqueInput
  }

  export type FacultyCreateNestedOneWithoutPatronInput = {
    create?: XOR<FacultyCreateWithoutPatronInput, FacultyUncheckedCreateWithoutPatronInput>
    connectOrCreate?: FacultyCreateOrConnectWithoutPatronInput
    connect?: FacultyWhereUniqueInput
  }

  export type TransactionCreateNestedManyWithoutPatronInput = {
    create?: XOR<TransactionCreateWithoutPatronInput, TransactionUncheckedCreateWithoutPatronInput> | TransactionCreateWithoutPatronInput[] | TransactionUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutPatronInput | TransactionCreateOrConnectWithoutPatronInput[]
    createMany?: TransactionCreateManyPatronInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type ReservationCreateNestedManyWithoutPatronInput = {
    create?: XOR<ReservationCreateWithoutPatronInput, ReservationUncheckedCreateWithoutPatronInput> | ReservationCreateWithoutPatronInput[] | ReservationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutPatronInput | ReservationCreateOrConnectWithoutPatronInput[]
    createMany?: ReservationCreateManyPatronInputEnvelope
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
  }

  export type FineCreateNestedManyWithoutPatronInput = {
    create?: XOR<FineCreateWithoutPatronInput, FineUncheckedCreateWithoutPatronInput> | FineCreateWithoutPatronInput[] | FineUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: FineCreateOrConnectWithoutPatronInput | FineCreateOrConnectWithoutPatronInput[]
    createMany?: FineCreateManyPatronInputEnvelope
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
  }

  export type NotificationCreateNestedManyWithoutPatronInput = {
    create?: XOR<NotificationCreateWithoutPatronInput, NotificationUncheckedCreateWithoutPatronInput> | NotificationCreateWithoutPatronInput[] | NotificationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutPatronInput | NotificationCreateOrConnectWithoutPatronInput[]
    createMany?: NotificationCreateManyPatronInputEnvelope
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
  }

  export type StudentUncheckedCreateNestedOneWithoutPatronInput = {
    create?: XOR<StudentCreateWithoutPatronInput, StudentUncheckedCreateWithoutPatronInput>
    connectOrCreate?: StudentCreateOrConnectWithoutPatronInput
    connect?: StudentWhereUniqueInput
  }

  export type FacultyUncheckedCreateNestedOneWithoutPatronInput = {
    create?: XOR<FacultyCreateWithoutPatronInput, FacultyUncheckedCreateWithoutPatronInput>
    connectOrCreate?: FacultyCreateOrConnectWithoutPatronInput
    connect?: FacultyWhereUniqueInput
  }

  export type TransactionUncheckedCreateNestedManyWithoutPatronInput = {
    create?: XOR<TransactionCreateWithoutPatronInput, TransactionUncheckedCreateWithoutPatronInput> | TransactionCreateWithoutPatronInput[] | TransactionUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutPatronInput | TransactionCreateOrConnectWithoutPatronInput[]
    createMany?: TransactionCreateManyPatronInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type ReservationUncheckedCreateNestedManyWithoutPatronInput = {
    create?: XOR<ReservationCreateWithoutPatronInput, ReservationUncheckedCreateWithoutPatronInput> | ReservationCreateWithoutPatronInput[] | ReservationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutPatronInput | ReservationCreateOrConnectWithoutPatronInput[]
    createMany?: ReservationCreateManyPatronInputEnvelope
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
  }

  export type FineUncheckedCreateNestedManyWithoutPatronInput = {
    create?: XOR<FineCreateWithoutPatronInput, FineUncheckedCreateWithoutPatronInput> | FineCreateWithoutPatronInput[] | FineUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: FineCreateOrConnectWithoutPatronInput | FineCreateOrConnectWithoutPatronInput[]
    createMany?: FineCreateManyPatronInputEnvelope
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
  }

  export type NotificationUncheckedCreateNestedManyWithoutPatronInput = {
    create?: XOR<NotificationCreateWithoutPatronInput, NotificationUncheckedCreateWithoutPatronInput> | NotificationCreateWithoutPatronInput[] | NotificationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutPatronInput | NotificationCreateOrConnectWithoutPatronInput[]
    createMany?: NotificationCreateManyPatronInputEnvelope
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type StudentUpdateOneWithoutPatronNestedInput = {
    create?: XOR<StudentCreateWithoutPatronInput, StudentUncheckedCreateWithoutPatronInput>
    connectOrCreate?: StudentCreateOrConnectWithoutPatronInput
    upsert?: StudentUpsertWithoutPatronInput
    disconnect?: StudentWhereInput | boolean
    delete?: StudentWhereInput | boolean
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutPatronInput, StudentUpdateWithoutPatronInput>, StudentUncheckedUpdateWithoutPatronInput>
  }

  export type FacultyUpdateOneWithoutPatronNestedInput = {
    create?: XOR<FacultyCreateWithoutPatronInput, FacultyUncheckedCreateWithoutPatronInput>
    connectOrCreate?: FacultyCreateOrConnectWithoutPatronInput
    upsert?: FacultyUpsertWithoutPatronInput
    disconnect?: FacultyWhereInput | boolean
    delete?: FacultyWhereInput | boolean
    connect?: FacultyWhereUniqueInput
    update?: XOR<XOR<FacultyUpdateToOneWithWhereWithoutPatronInput, FacultyUpdateWithoutPatronInput>, FacultyUncheckedUpdateWithoutPatronInput>
  }

  export type TransactionUpdateManyWithoutPatronNestedInput = {
    create?: XOR<TransactionCreateWithoutPatronInput, TransactionUncheckedCreateWithoutPatronInput> | TransactionCreateWithoutPatronInput[] | TransactionUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutPatronInput | TransactionCreateOrConnectWithoutPatronInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutPatronInput | TransactionUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: TransactionCreateManyPatronInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutPatronInput | TransactionUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutPatronInput | TransactionUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type ReservationUpdateManyWithoutPatronNestedInput = {
    create?: XOR<ReservationCreateWithoutPatronInput, ReservationUncheckedCreateWithoutPatronInput> | ReservationCreateWithoutPatronInput[] | ReservationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutPatronInput | ReservationCreateOrConnectWithoutPatronInput[]
    upsert?: ReservationUpsertWithWhereUniqueWithoutPatronInput | ReservationUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: ReservationCreateManyPatronInputEnvelope
    set?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    disconnect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    delete?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    update?: ReservationUpdateWithWhereUniqueWithoutPatronInput | ReservationUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: ReservationUpdateManyWithWhereWithoutPatronInput | ReservationUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: ReservationScalarWhereInput | ReservationScalarWhereInput[]
  }

  export type FineUpdateManyWithoutPatronNestedInput = {
    create?: XOR<FineCreateWithoutPatronInput, FineUncheckedCreateWithoutPatronInput> | FineCreateWithoutPatronInput[] | FineUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: FineCreateOrConnectWithoutPatronInput | FineCreateOrConnectWithoutPatronInput[]
    upsert?: FineUpsertWithWhereUniqueWithoutPatronInput | FineUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: FineCreateManyPatronInputEnvelope
    set?: FineWhereUniqueInput | FineWhereUniqueInput[]
    disconnect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    delete?: FineWhereUniqueInput | FineWhereUniqueInput[]
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    update?: FineUpdateWithWhereUniqueWithoutPatronInput | FineUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: FineUpdateManyWithWhereWithoutPatronInput | FineUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: FineScalarWhereInput | FineScalarWhereInput[]
  }

  export type NotificationUpdateManyWithoutPatronNestedInput = {
    create?: XOR<NotificationCreateWithoutPatronInput, NotificationUncheckedCreateWithoutPatronInput> | NotificationCreateWithoutPatronInput[] | NotificationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutPatronInput | NotificationCreateOrConnectWithoutPatronInput[]
    upsert?: NotificationUpsertWithWhereUniqueWithoutPatronInput | NotificationUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: NotificationCreateManyPatronInputEnvelope
    set?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    disconnect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    delete?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    update?: NotificationUpdateWithWhereUniqueWithoutPatronInput | NotificationUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: NotificationUpdateManyWithWhereWithoutPatronInput | NotificationUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StudentUncheckedUpdateOneWithoutPatronNestedInput = {
    create?: XOR<StudentCreateWithoutPatronInput, StudentUncheckedCreateWithoutPatronInput>
    connectOrCreate?: StudentCreateOrConnectWithoutPatronInput
    upsert?: StudentUpsertWithoutPatronInput
    disconnect?: StudentWhereInput | boolean
    delete?: StudentWhereInput | boolean
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutPatronInput, StudentUpdateWithoutPatronInput>, StudentUncheckedUpdateWithoutPatronInput>
  }

  export type FacultyUncheckedUpdateOneWithoutPatronNestedInput = {
    create?: XOR<FacultyCreateWithoutPatronInput, FacultyUncheckedCreateWithoutPatronInput>
    connectOrCreate?: FacultyCreateOrConnectWithoutPatronInput
    upsert?: FacultyUpsertWithoutPatronInput
    disconnect?: FacultyWhereInput | boolean
    delete?: FacultyWhereInput | boolean
    connect?: FacultyWhereUniqueInput
    update?: XOR<XOR<FacultyUpdateToOneWithWhereWithoutPatronInput, FacultyUpdateWithoutPatronInput>, FacultyUncheckedUpdateWithoutPatronInput>
  }

  export type TransactionUncheckedUpdateManyWithoutPatronNestedInput = {
    create?: XOR<TransactionCreateWithoutPatronInput, TransactionUncheckedCreateWithoutPatronInput> | TransactionCreateWithoutPatronInput[] | TransactionUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutPatronInput | TransactionCreateOrConnectWithoutPatronInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutPatronInput | TransactionUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: TransactionCreateManyPatronInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutPatronInput | TransactionUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutPatronInput | TransactionUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type ReservationUncheckedUpdateManyWithoutPatronNestedInput = {
    create?: XOR<ReservationCreateWithoutPatronInput, ReservationUncheckedCreateWithoutPatronInput> | ReservationCreateWithoutPatronInput[] | ReservationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutPatronInput | ReservationCreateOrConnectWithoutPatronInput[]
    upsert?: ReservationUpsertWithWhereUniqueWithoutPatronInput | ReservationUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: ReservationCreateManyPatronInputEnvelope
    set?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    disconnect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    delete?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    update?: ReservationUpdateWithWhereUniqueWithoutPatronInput | ReservationUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: ReservationUpdateManyWithWhereWithoutPatronInput | ReservationUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: ReservationScalarWhereInput | ReservationScalarWhereInput[]
  }

  export type FineUncheckedUpdateManyWithoutPatronNestedInput = {
    create?: XOR<FineCreateWithoutPatronInput, FineUncheckedCreateWithoutPatronInput> | FineCreateWithoutPatronInput[] | FineUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: FineCreateOrConnectWithoutPatronInput | FineCreateOrConnectWithoutPatronInput[]
    upsert?: FineUpsertWithWhereUniqueWithoutPatronInput | FineUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: FineCreateManyPatronInputEnvelope
    set?: FineWhereUniqueInput | FineWhereUniqueInput[]
    disconnect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    delete?: FineWhereUniqueInput | FineWhereUniqueInput[]
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    update?: FineUpdateWithWhereUniqueWithoutPatronInput | FineUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: FineUpdateManyWithWhereWithoutPatronInput | FineUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: FineScalarWhereInput | FineScalarWhereInput[]
  }

  export type NotificationUncheckedUpdateManyWithoutPatronNestedInput = {
    create?: XOR<NotificationCreateWithoutPatronInput, NotificationUncheckedCreateWithoutPatronInput> | NotificationCreateWithoutPatronInput[] | NotificationUncheckedCreateWithoutPatronInput[]
    connectOrCreate?: NotificationCreateOrConnectWithoutPatronInput | NotificationCreateOrConnectWithoutPatronInput[]
    upsert?: NotificationUpsertWithWhereUniqueWithoutPatronInput | NotificationUpsertWithWhereUniqueWithoutPatronInput[]
    createMany?: NotificationCreateManyPatronInputEnvelope
    set?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    disconnect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    delete?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    connect?: NotificationWhereUniqueInput | NotificationWhereUniqueInput[]
    update?: NotificationUpdateWithWhereUniqueWithoutPatronInput | NotificationUpdateWithWhereUniqueWithoutPatronInput[]
    updateMany?: NotificationUpdateManyWithWhereWithoutPatronInput | NotificationUpdateManyWithWhereWithoutPatronInput[]
    deleteMany?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
  }

  export type LibrarySettingsCreateNestedManyWithoutUpdatedByInput = {
    create?: XOR<LibrarySettingsCreateWithoutUpdatedByInput, LibrarySettingsUncheckedCreateWithoutUpdatedByInput> | LibrarySettingsCreateWithoutUpdatedByInput[] | LibrarySettingsUncheckedCreateWithoutUpdatedByInput[]
    connectOrCreate?: LibrarySettingsCreateOrConnectWithoutUpdatedByInput | LibrarySettingsCreateOrConnectWithoutUpdatedByInput[]
    createMany?: LibrarySettingsCreateManyUpdatedByInputEnvelope
    connect?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
  }

  export type LibrarySettingsUncheckedCreateNestedManyWithoutUpdatedByInput = {
    create?: XOR<LibrarySettingsCreateWithoutUpdatedByInput, LibrarySettingsUncheckedCreateWithoutUpdatedByInput> | LibrarySettingsCreateWithoutUpdatedByInput[] | LibrarySettingsUncheckedCreateWithoutUpdatedByInput[]
    connectOrCreate?: LibrarySettingsCreateOrConnectWithoutUpdatedByInput | LibrarySettingsCreateOrConnectWithoutUpdatedByInput[]
    createMany?: LibrarySettingsCreateManyUpdatedByInputEnvelope
    connect?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
  }

  export type LibrarySettingsUpdateManyWithoutUpdatedByNestedInput = {
    create?: XOR<LibrarySettingsCreateWithoutUpdatedByInput, LibrarySettingsUncheckedCreateWithoutUpdatedByInput> | LibrarySettingsCreateWithoutUpdatedByInput[] | LibrarySettingsUncheckedCreateWithoutUpdatedByInput[]
    connectOrCreate?: LibrarySettingsCreateOrConnectWithoutUpdatedByInput | LibrarySettingsCreateOrConnectWithoutUpdatedByInput[]
    upsert?: LibrarySettingsUpsertWithWhereUniqueWithoutUpdatedByInput | LibrarySettingsUpsertWithWhereUniqueWithoutUpdatedByInput[]
    createMany?: LibrarySettingsCreateManyUpdatedByInputEnvelope
    set?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    disconnect?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    delete?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    connect?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    update?: LibrarySettingsUpdateWithWhereUniqueWithoutUpdatedByInput | LibrarySettingsUpdateWithWhereUniqueWithoutUpdatedByInput[]
    updateMany?: LibrarySettingsUpdateManyWithWhereWithoutUpdatedByInput | LibrarySettingsUpdateManyWithWhereWithoutUpdatedByInput[]
    deleteMany?: LibrarySettingsScalarWhereInput | LibrarySettingsScalarWhereInput[]
  }

  export type LibrarySettingsUncheckedUpdateManyWithoutUpdatedByNestedInput = {
    create?: XOR<LibrarySettingsCreateWithoutUpdatedByInput, LibrarySettingsUncheckedCreateWithoutUpdatedByInput> | LibrarySettingsCreateWithoutUpdatedByInput[] | LibrarySettingsUncheckedCreateWithoutUpdatedByInput[]
    connectOrCreate?: LibrarySettingsCreateOrConnectWithoutUpdatedByInput | LibrarySettingsCreateOrConnectWithoutUpdatedByInput[]
    upsert?: LibrarySettingsUpsertWithWhereUniqueWithoutUpdatedByInput | LibrarySettingsUpsertWithWhereUniqueWithoutUpdatedByInput[]
    createMany?: LibrarySettingsCreateManyUpdatedByInputEnvelope
    set?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    disconnect?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    delete?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    connect?: LibrarySettingsWhereUniqueInput | LibrarySettingsWhereUniqueInput[]
    update?: LibrarySettingsUpdateWithWhereUniqueWithoutUpdatedByInput | LibrarySettingsUpdateWithWhereUniqueWithoutUpdatedByInput[]
    updateMany?: LibrarySettingsUpdateManyWithWhereWithoutUpdatedByInput | LibrarySettingsUpdateManyWithWhereWithoutUpdatedByInput[]
    deleteMany?: LibrarySettingsScalarWhereInput | LibrarySettingsScalarWhereInput[]
  }

  export type TransactionCreateNestedManyWithoutProcessedByInput = {
    create?: XOR<TransactionCreateWithoutProcessedByInput, TransactionUncheckedCreateWithoutProcessedByInput> | TransactionCreateWithoutProcessedByInput[] | TransactionUncheckedCreateWithoutProcessedByInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutProcessedByInput | TransactionCreateOrConnectWithoutProcessedByInput[]
    createMany?: TransactionCreateManyProcessedByInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedManyWithoutProcessedByInput = {
    create?: XOR<TransactionCreateWithoutProcessedByInput, TransactionUncheckedCreateWithoutProcessedByInput> | TransactionCreateWithoutProcessedByInput[] | TransactionUncheckedCreateWithoutProcessedByInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutProcessedByInput | TransactionCreateOrConnectWithoutProcessedByInput[]
    createMany?: TransactionCreateManyProcessedByInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type TransactionUpdateManyWithoutProcessedByNestedInput = {
    create?: XOR<TransactionCreateWithoutProcessedByInput, TransactionUncheckedCreateWithoutProcessedByInput> | TransactionCreateWithoutProcessedByInput[] | TransactionUncheckedCreateWithoutProcessedByInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutProcessedByInput | TransactionCreateOrConnectWithoutProcessedByInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutProcessedByInput | TransactionUpsertWithWhereUniqueWithoutProcessedByInput[]
    createMany?: TransactionCreateManyProcessedByInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutProcessedByInput | TransactionUpdateWithWhereUniqueWithoutProcessedByInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutProcessedByInput | TransactionUpdateManyWithWhereWithoutProcessedByInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type TransactionUncheckedUpdateManyWithoutProcessedByNestedInput = {
    create?: XOR<TransactionCreateWithoutProcessedByInput, TransactionUncheckedCreateWithoutProcessedByInput> | TransactionCreateWithoutProcessedByInput[] | TransactionUncheckedCreateWithoutProcessedByInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutProcessedByInput | TransactionCreateOrConnectWithoutProcessedByInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutProcessedByInput | TransactionUpsertWithWhereUniqueWithoutProcessedByInput[]
    createMany?: TransactionCreateManyProcessedByInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutProcessedByInput | TransactionUpdateWithWhereUniqueWithoutProcessedByInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutProcessedByInput | TransactionUpdateManyWithWhereWithoutProcessedByInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type PatronCreateNestedOneWithoutStudentProfileInput = {
    create?: XOR<PatronCreateWithoutStudentProfileInput, PatronUncheckedCreateWithoutStudentProfileInput>
    connectOrCreate?: PatronCreateOrConnectWithoutStudentProfileInput
    connect?: PatronWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PatronUpdateOneRequiredWithoutStudentProfileNestedInput = {
    create?: XOR<PatronCreateWithoutStudentProfileInput, PatronUncheckedCreateWithoutStudentProfileInput>
    connectOrCreate?: PatronCreateOrConnectWithoutStudentProfileInput
    upsert?: PatronUpsertWithoutStudentProfileInput
    connect?: PatronWhereUniqueInput
    update?: XOR<XOR<PatronUpdateToOneWithWhereWithoutStudentProfileInput, PatronUpdateWithoutStudentProfileInput>, PatronUncheckedUpdateWithoutStudentProfileInput>
  }

  export type PatronCreateNestedOneWithoutFacultyProfileInput = {
    create?: XOR<PatronCreateWithoutFacultyProfileInput, PatronUncheckedCreateWithoutFacultyProfileInput>
    connectOrCreate?: PatronCreateOrConnectWithoutFacultyProfileInput
    connect?: PatronWhereUniqueInput
  }

  export type PatronUpdateOneRequiredWithoutFacultyProfileNestedInput = {
    create?: XOR<PatronCreateWithoutFacultyProfileInput, PatronUncheckedCreateWithoutFacultyProfileInput>
    connectOrCreate?: PatronCreateOrConnectWithoutFacultyProfileInput
    upsert?: PatronUpsertWithoutFacultyProfileInput
    connect?: PatronWhereUniqueInput
    update?: XOR<XOR<PatronUpdateToOneWithWhereWithoutFacultyProfileInput, PatronUpdateWithoutFacultyProfileInput>, PatronUncheckedUpdateWithoutFacultyProfileInput>
  }

  export type ItemCreateNestedManyWithoutCategoryInput = {
    create?: XOR<ItemCreateWithoutCategoryInput, ItemUncheckedCreateWithoutCategoryInput> | ItemCreateWithoutCategoryInput[] | ItemUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ItemCreateOrConnectWithoutCategoryInput | ItemCreateOrConnectWithoutCategoryInput[]
    createMany?: ItemCreateManyCategoryInputEnvelope
    connect?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
  }

  export type ItemUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<ItemCreateWithoutCategoryInput, ItemUncheckedCreateWithoutCategoryInput> | ItemCreateWithoutCategoryInput[] | ItemUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ItemCreateOrConnectWithoutCategoryInput | ItemCreateOrConnectWithoutCategoryInput[]
    createMany?: ItemCreateManyCategoryInputEnvelope
    connect?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
  }

  export type ItemUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<ItemCreateWithoutCategoryInput, ItemUncheckedCreateWithoutCategoryInput> | ItemCreateWithoutCategoryInput[] | ItemUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ItemCreateOrConnectWithoutCategoryInput | ItemCreateOrConnectWithoutCategoryInput[]
    upsert?: ItemUpsertWithWhereUniqueWithoutCategoryInput | ItemUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: ItemCreateManyCategoryInputEnvelope
    set?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    disconnect?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    delete?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    connect?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    update?: ItemUpdateWithWhereUniqueWithoutCategoryInput | ItemUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: ItemUpdateManyWithWhereWithoutCategoryInput | ItemUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: ItemScalarWhereInput | ItemScalarWhereInput[]
  }

  export type ItemUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<ItemCreateWithoutCategoryInput, ItemUncheckedCreateWithoutCategoryInput> | ItemCreateWithoutCategoryInput[] | ItemUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ItemCreateOrConnectWithoutCategoryInput | ItemCreateOrConnectWithoutCategoryInput[]
    upsert?: ItemUpsertWithWhereUniqueWithoutCategoryInput | ItemUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: ItemCreateManyCategoryInputEnvelope
    set?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    disconnect?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    delete?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    connect?: ItemWhereUniqueInput | ItemWhereUniqueInput[]
    update?: ItemUpdateWithWhereUniqueWithoutCategoryInput | ItemUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: ItemUpdateManyWithWhereWithoutCategoryInput | ItemUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: ItemScalarWhereInput | ItemScalarWhereInput[]
  }

  export type CategoryCreateNestedOneWithoutItemsInput = {
    create?: XOR<CategoryCreateWithoutItemsInput, CategoryUncheckedCreateWithoutItemsInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutItemsInput
    connect?: CategoryWhereUniqueInput
  }

  export type TransactionCreateNestedManyWithoutItemInput = {
    create?: XOR<TransactionCreateWithoutItemInput, TransactionUncheckedCreateWithoutItemInput> | TransactionCreateWithoutItemInput[] | TransactionUncheckedCreateWithoutItemInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutItemInput | TransactionCreateOrConnectWithoutItemInput[]
    createMany?: TransactionCreateManyItemInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type ReservationCreateNestedManyWithoutItemInput = {
    create?: XOR<ReservationCreateWithoutItemInput, ReservationUncheckedCreateWithoutItemInput> | ReservationCreateWithoutItemInput[] | ReservationUncheckedCreateWithoutItemInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutItemInput | ReservationCreateOrConnectWithoutItemInput[]
    createMany?: ReservationCreateManyItemInputEnvelope
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
  }

  export type TransactionUncheckedCreateNestedManyWithoutItemInput = {
    create?: XOR<TransactionCreateWithoutItemInput, TransactionUncheckedCreateWithoutItemInput> | TransactionCreateWithoutItemInput[] | TransactionUncheckedCreateWithoutItemInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutItemInput | TransactionCreateOrConnectWithoutItemInput[]
    createMany?: TransactionCreateManyItemInputEnvelope
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
  }

  export type ReservationUncheckedCreateNestedManyWithoutItemInput = {
    create?: XOR<ReservationCreateWithoutItemInput, ReservationUncheckedCreateWithoutItemInput> | ReservationCreateWithoutItemInput[] | ReservationUncheckedCreateWithoutItemInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutItemInput | ReservationCreateOrConnectWithoutItemInput[]
    createMany?: ReservationCreateManyItemInputEnvelope
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CategoryUpdateOneWithoutItemsNestedInput = {
    create?: XOR<CategoryCreateWithoutItemsInput, CategoryUncheckedCreateWithoutItemsInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutItemsInput
    upsert?: CategoryUpsertWithoutItemsInput
    disconnect?: CategoryWhereInput | boolean
    delete?: CategoryWhereInput | boolean
    connect?: CategoryWhereUniqueInput
    update?: XOR<XOR<CategoryUpdateToOneWithWhereWithoutItemsInput, CategoryUpdateWithoutItemsInput>, CategoryUncheckedUpdateWithoutItemsInput>
  }

  export type TransactionUpdateManyWithoutItemNestedInput = {
    create?: XOR<TransactionCreateWithoutItemInput, TransactionUncheckedCreateWithoutItemInput> | TransactionCreateWithoutItemInput[] | TransactionUncheckedCreateWithoutItemInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutItemInput | TransactionCreateOrConnectWithoutItemInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutItemInput | TransactionUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: TransactionCreateManyItemInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutItemInput | TransactionUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutItemInput | TransactionUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type ReservationUpdateManyWithoutItemNestedInput = {
    create?: XOR<ReservationCreateWithoutItemInput, ReservationUncheckedCreateWithoutItemInput> | ReservationCreateWithoutItemInput[] | ReservationUncheckedCreateWithoutItemInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutItemInput | ReservationCreateOrConnectWithoutItemInput[]
    upsert?: ReservationUpsertWithWhereUniqueWithoutItemInput | ReservationUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: ReservationCreateManyItemInputEnvelope
    set?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    disconnect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    delete?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    update?: ReservationUpdateWithWhereUniqueWithoutItemInput | ReservationUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: ReservationUpdateManyWithWhereWithoutItemInput | ReservationUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: ReservationScalarWhereInput | ReservationScalarWhereInput[]
  }

  export type TransactionUncheckedUpdateManyWithoutItemNestedInput = {
    create?: XOR<TransactionCreateWithoutItemInput, TransactionUncheckedCreateWithoutItemInput> | TransactionCreateWithoutItemInput[] | TransactionUncheckedCreateWithoutItemInput[]
    connectOrCreate?: TransactionCreateOrConnectWithoutItemInput | TransactionCreateOrConnectWithoutItemInput[]
    upsert?: TransactionUpsertWithWhereUniqueWithoutItemInput | TransactionUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: TransactionCreateManyItemInputEnvelope
    set?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    disconnect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    delete?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    connect?: TransactionWhereUniqueInput | TransactionWhereUniqueInput[]
    update?: TransactionUpdateWithWhereUniqueWithoutItemInput | TransactionUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: TransactionUpdateManyWithWhereWithoutItemInput | TransactionUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
  }

  export type ReservationUncheckedUpdateManyWithoutItemNestedInput = {
    create?: XOR<ReservationCreateWithoutItemInput, ReservationUncheckedCreateWithoutItemInput> | ReservationCreateWithoutItemInput[] | ReservationUncheckedCreateWithoutItemInput[]
    connectOrCreate?: ReservationCreateOrConnectWithoutItemInput | ReservationCreateOrConnectWithoutItemInput[]
    upsert?: ReservationUpsertWithWhereUniqueWithoutItemInput | ReservationUpsertWithWhereUniqueWithoutItemInput[]
    createMany?: ReservationCreateManyItemInputEnvelope
    set?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    disconnect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    delete?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    connect?: ReservationWhereUniqueInput | ReservationWhereUniqueInput[]
    update?: ReservationUpdateWithWhereUniqueWithoutItemInput | ReservationUpdateWithWhereUniqueWithoutItemInput[]
    updateMany?: ReservationUpdateManyWithWhereWithoutItemInput | ReservationUpdateManyWithWhereWithoutItemInput[]
    deleteMany?: ReservationScalarWhereInput | ReservationScalarWhereInput[]
  }

  export type ItemCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<ItemCreateWithoutTransactionsInput, ItemUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: ItemCreateOrConnectWithoutTransactionsInput
    connect?: ItemWhereUniqueInput
  }

  export type PatronCreateNestedOneWithoutBorrowedItemsInput = {
    create?: XOR<PatronCreateWithoutBorrowedItemsInput, PatronUncheckedCreateWithoutBorrowedItemsInput>
    connectOrCreate?: PatronCreateOrConnectWithoutBorrowedItemsInput
    connect?: PatronWhereUniqueInput
  }

  export type LibrarianCreateNestedOneWithoutProcessedTransactionsInput = {
    create?: XOR<LibrarianCreateWithoutProcessedTransactionsInput, LibrarianUncheckedCreateWithoutProcessedTransactionsInput>
    connectOrCreate?: LibrarianCreateOrConnectWithoutProcessedTransactionsInput
    connect?: LibrarianWhereUniqueInput
  }

  export type FineCreateNestedManyWithoutTransactionInput = {
    create?: XOR<FineCreateWithoutTransactionInput, FineUncheckedCreateWithoutTransactionInput> | FineCreateWithoutTransactionInput[] | FineUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: FineCreateOrConnectWithoutTransactionInput | FineCreateOrConnectWithoutTransactionInput[]
    createMany?: FineCreateManyTransactionInputEnvelope
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
  }

  export type FineUncheckedCreateNestedManyWithoutTransactionInput = {
    create?: XOR<FineCreateWithoutTransactionInput, FineUncheckedCreateWithoutTransactionInput> | FineCreateWithoutTransactionInput[] | FineUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: FineCreateOrConnectWithoutTransactionInput | FineCreateOrConnectWithoutTransactionInput[]
    createMany?: FineCreateManyTransactionInputEnvelope
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ItemUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<ItemCreateWithoutTransactionsInput, ItemUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: ItemCreateOrConnectWithoutTransactionsInput
    upsert?: ItemUpsertWithoutTransactionsInput
    connect?: ItemWhereUniqueInput
    update?: XOR<XOR<ItemUpdateToOneWithWhereWithoutTransactionsInput, ItemUpdateWithoutTransactionsInput>, ItemUncheckedUpdateWithoutTransactionsInput>
  }

  export type PatronUpdateOneRequiredWithoutBorrowedItemsNestedInput = {
    create?: XOR<PatronCreateWithoutBorrowedItemsInput, PatronUncheckedCreateWithoutBorrowedItemsInput>
    connectOrCreate?: PatronCreateOrConnectWithoutBorrowedItemsInput
    upsert?: PatronUpsertWithoutBorrowedItemsInput
    connect?: PatronWhereUniqueInput
    update?: XOR<XOR<PatronUpdateToOneWithWhereWithoutBorrowedItemsInput, PatronUpdateWithoutBorrowedItemsInput>, PatronUncheckedUpdateWithoutBorrowedItemsInput>
  }

  export type LibrarianUpdateOneWithoutProcessedTransactionsNestedInput = {
    create?: XOR<LibrarianCreateWithoutProcessedTransactionsInput, LibrarianUncheckedCreateWithoutProcessedTransactionsInput>
    connectOrCreate?: LibrarianCreateOrConnectWithoutProcessedTransactionsInput
    upsert?: LibrarianUpsertWithoutProcessedTransactionsInput
    disconnect?: LibrarianWhereInput | boolean
    delete?: LibrarianWhereInput | boolean
    connect?: LibrarianWhereUniqueInput
    update?: XOR<XOR<LibrarianUpdateToOneWithWhereWithoutProcessedTransactionsInput, LibrarianUpdateWithoutProcessedTransactionsInput>, LibrarianUncheckedUpdateWithoutProcessedTransactionsInput>
  }

  export type FineUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<FineCreateWithoutTransactionInput, FineUncheckedCreateWithoutTransactionInput> | FineCreateWithoutTransactionInput[] | FineUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: FineCreateOrConnectWithoutTransactionInput | FineCreateOrConnectWithoutTransactionInput[]
    upsert?: FineUpsertWithWhereUniqueWithoutTransactionInput | FineUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: FineCreateManyTransactionInputEnvelope
    set?: FineWhereUniqueInput | FineWhereUniqueInput[]
    disconnect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    delete?: FineWhereUniqueInput | FineWhereUniqueInput[]
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    update?: FineUpdateWithWhereUniqueWithoutTransactionInput | FineUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: FineUpdateManyWithWhereWithoutTransactionInput | FineUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: FineScalarWhereInput | FineScalarWhereInput[]
  }

  export type FineUncheckedUpdateManyWithoutTransactionNestedInput = {
    create?: XOR<FineCreateWithoutTransactionInput, FineUncheckedCreateWithoutTransactionInput> | FineCreateWithoutTransactionInput[] | FineUncheckedCreateWithoutTransactionInput[]
    connectOrCreate?: FineCreateOrConnectWithoutTransactionInput | FineCreateOrConnectWithoutTransactionInput[]
    upsert?: FineUpsertWithWhereUniqueWithoutTransactionInput | FineUpsertWithWhereUniqueWithoutTransactionInput[]
    createMany?: FineCreateManyTransactionInputEnvelope
    set?: FineWhereUniqueInput | FineWhereUniqueInput[]
    disconnect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    delete?: FineWhereUniqueInput | FineWhereUniqueInput[]
    connect?: FineWhereUniqueInput | FineWhereUniqueInput[]
    update?: FineUpdateWithWhereUniqueWithoutTransactionInput | FineUpdateWithWhereUniqueWithoutTransactionInput[]
    updateMany?: FineUpdateManyWithWhereWithoutTransactionInput | FineUpdateManyWithWhereWithoutTransactionInput[]
    deleteMany?: FineScalarWhereInput | FineScalarWhereInput[]
  }

  export type ItemCreateNestedOneWithoutReservationsInput = {
    create?: XOR<ItemCreateWithoutReservationsInput, ItemUncheckedCreateWithoutReservationsInput>
    connectOrCreate?: ItemCreateOrConnectWithoutReservationsInput
    connect?: ItemWhereUniqueInput
  }

  export type PatronCreateNestedOneWithoutReservationsInput = {
    create?: XOR<PatronCreateWithoutReservationsInput, PatronUncheckedCreateWithoutReservationsInput>
    connectOrCreate?: PatronCreateOrConnectWithoutReservationsInput
    connect?: PatronWhereUniqueInput
  }

  export type ItemUpdateOneRequiredWithoutReservationsNestedInput = {
    create?: XOR<ItemCreateWithoutReservationsInput, ItemUncheckedCreateWithoutReservationsInput>
    connectOrCreate?: ItemCreateOrConnectWithoutReservationsInput
    upsert?: ItemUpsertWithoutReservationsInput
    connect?: ItemWhereUniqueInput
    update?: XOR<XOR<ItemUpdateToOneWithWhereWithoutReservationsInput, ItemUpdateWithoutReservationsInput>, ItemUncheckedUpdateWithoutReservationsInput>
  }

  export type PatronUpdateOneRequiredWithoutReservationsNestedInput = {
    create?: XOR<PatronCreateWithoutReservationsInput, PatronUncheckedCreateWithoutReservationsInput>
    connectOrCreate?: PatronCreateOrConnectWithoutReservationsInput
    upsert?: PatronUpsertWithoutReservationsInput
    connect?: PatronWhereUniqueInput
    update?: XOR<XOR<PatronUpdateToOneWithWhereWithoutReservationsInput, PatronUpdateWithoutReservationsInput>, PatronUncheckedUpdateWithoutReservationsInput>
  }

  export type PatronCreateNestedOneWithoutFinesInput = {
    create?: XOR<PatronCreateWithoutFinesInput, PatronUncheckedCreateWithoutFinesInput>
    connectOrCreate?: PatronCreateOrConnectWithoutFinesInput
    connect?: PatronWhereUniqueInput
  }

  export type TransactionCreateNestedOneWithoutFinesInput = {
    create?: XOR<TransactionCreateWithoutFinesInput, TransactionUncheckedCreateWithoutFinesInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutFinesInput
    connect?: TransactionWhereUniqueInput
  }

  export type PatronUpdateOneRequiredWithoutFinesNestedInput = {
    create?: XOR<PatronCreateWithoutFinesInput, PatronUncheckedCreateWithoutFinesInput>
    connectOrCreate?: PatronCreateOrConnectWithoutFinesInput
    upsert?: PatronUpsertWithoutFinesInput
    connect?: PatronWhereUniqueInput
    update?: XOR<XOR<PatronUpdateToOneWithWhereWithoutFinesInput, PatronUpdateWithoutFinesInput>, PatronUncheckedUpdateWithoutFinesInput>
  }

  export type TransactionUpdateOneWithoutFinesNestedInput = {
    create?: XOR<TransactionCreateWithoutFinesInput, TransactionUncheckedCreateWithoutFinesInput>
    connectOrCreate?: TransactionCreateOrConnectWithoutFinesInput
    upsert?: TransactionUpsertWithoutFinesInput
    disconnect?: TransactionWhereInput | boolean
    delete?: TransactionWhereInput | boolean
    connect?: TransactionWhereUniqueInput
    update?: XOR<XOR<TransactionUpdateToOneWithWhereWithoutFinesInput, TransactionUpdateWithoutFinesInput>, TransactionUncheckedUpdateWithoutFinesInput>
  }

  export type PatronCreateNestedOneWithoutNotificationsInput = {
    create?: XOR<PatronCreateWithoutNotificationsInput, PatronUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: PatronCreateOrConnectWithoutNotificationsInput
    connect?: PatronWhereUniqueInput
  }

  export type PatronUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: XOR<PatronCreateWithoutNotificationsInput, PatronUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: PatronCreateOrConnectWithoutNotificationsInput
    upsert?: PatronUpsertWithoutNotificationsInput
    connect?: PatronWhereUniqueInput
    update?: XOR<XOR<PatronUpdateToOneWithWhereWithoutNotificationsInput, PatronUpdateWithoutNotificationsInput>, PatronUncheckedUpdateWithoutNotificationsInput>
  }

  export type AdminCreateNestedOneWithoutUpdatedSettingsInput = {
    create?: XOR<AdminCreateWithoutUpdatedSettingsInput, AdminUncheckedCreateWithoutUpdatedSettingsInput>
    connectOrCreate?: AdminCreateOrConnectWithoutUpdatedSettingsInput
    connect?: AdminWhereUniqueInput
  }

  export type AdminUpdateOneWithoutUpdatedSettingsNestedInput = {
    create?: XOR<AdminCreateWithoutUpdatedSettingsInput, AdminUncheckedCreateWithoutUpdatedSettingsInput>
    connectOrCreate?: AdminCreateOrConnectWithoutUpdatedSettingsInput
    upsert?: AdminUpsertWithoutUpdatedSettingsInput
    disconnect?: AdminWhereInput | boolean
    delete?: AdminWhereInput | boolean
    connect?: AdminWhereUniqueInput
    update?: XOR<XOR<AdminUpdateToOneWithWhereWithoutUpdatedSettingsInput, AdminUpdateWithoutUpdatedSettingsInput>, AdminUncheckedUpdateWithoutUpdatedSettingsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type StudentCreateWithoutPatronInput = {
    studentDepartment?: string | null
    studentSemester?: number | null
    studentRollNo?: number | null
    studentEnrollmentNumber?: number | null
    studentProfileImage?: string | null
    studentYear?: number | null
  }

  export type StudentUncheckedCreateWithoutPatronInput = {
    studentId?: number
    studentDepartment?: string | null
    studentSemester?: number | null
    studentRollNo?: number | null
    studentEnrollmentNumber?: number | null
    studentProfileImage?: string | null
    studentYear?: number | null
  }

  export type StudentCreateOrConnectWithoutPatronInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutPatronInput, StudentUncheckedCreateWithoutPatronInput>
  }

  export type FacultyCreateWithoutPatronInput = {
    facultyDepartment?: string | null
    facultyProfileImage?: string | null
    facultyDesignation?: string | null
  }

  export type FacultyUncheckedCreateWithoutPatronInput = {
    facultyId?: number
    facultyDepartment?: string | null
    facultyProfileImage?: string | null
    facultyDesignation?: string | null
  }

  export type FacultyCreateOrConnectWithoutPatronInput = {
    where: FacultyWhereUniqueInput
    create: XOR<FacultyCreateWithoutPatronInput, FacultyUncheckedCreateWithoutPatronInput>
  }

  export type TransactionCreateWithoutPatronInput = {
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    item: ItemCreateNestedOneWithoutTransactionsInput
    processedBy?: LibrarianCreateNestedOneWithoutProcessedTransactionsInput
    fines?: FineCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutPatronInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    itemId: number
    processedById?: number | null
    fines?: FineUncheckedCreateNestedManyWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutPatronInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutPatronInput, TransactionUncheckedCreateWithoutPatronInput>
  }

  export type TransactionCreateManyPatronInputEnvelope = {
    data: TransactionCreateManyPatronInput | TransactionCreateManyPatronInput[]
    skipDuplicates?: boolean
  }

  export type ReservationCreateWithoutPatronInput = {
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    item: ItemCreateNestedOneWithoutReservationsInput
  }

  export type ReservationUncheckedCreateWithoutPatronInput = {
    reservationId?: number
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    itemId: number
  }

  export type ReservationCreateOrConnectWithoutPatronInput = {
    where: ReservationWhereUniqueInput
    create: XOR<ReservationCreateWithoutPatronInput, ReservationUncheckedCreateWithoutPatronInput>
  }

  export type ReservationCreateManyPatronInputEnvelope = {
    data: ReservationCreateManyPatronInput | ReservationCreateManyPatronInput[]
    skipDuplicates?: boolean
  }

  export type FineCreateWithoutPatronInput = {
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transaction?: TransactionCreateNestedOneWithoutFinesInput
  }

  export type FineUncheckedCreateWithoutPatronInput = {
    fineId?: number
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionId?: number | null
  }

  export type FineCreateOrConnectWithoutPatronInput = {
    where: FineWhereUniqueInput
    create: XOR<FineCreateWithoutPatronInput, FineUncheckedCreateWithoutPatronInput>
  }

  export type FineCreateManyPatronInputEnvelope = {
    data: FineCreateManyPatronInput | FineCreateManyPatronInput[]
    skipDuplicates?: boolean
  }

  export type NotificationCreateWithoutPatronInput = {
    title: string
    message: string
    type: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type NotificationUncheckedCreateWithoutPatronInput = {
    notificationId?: number
    title: string
    message: string
    type: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type NotificationCreateOrConnectWithoutPatronInput = {
    where: NotificationWhereUniqueInput
    create: XOR<NotificationCreateWithoutPatronInput, NotificationUncheckedCreateWithoutPatronInput>
  }

  export type NotificationCreateManyPatronInputEnvelope = {
    data: NotificationCreateManyPatronInput | NotificationCreateManyPatronInput[]
    skipDuplicates?: boolean
  }

  export type StudentUpsertWithoutPatronInput = {
    update: XOR<StudentUpdateWithoutPatronInput, StudentUncheckedUpdateWithoutPatronInput>
    create: XOR<StudentCreateWithoutPatronInput, StudentUncheckedCreateWithoutPatronInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutPatronInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutPatronInput, StudentUncheckedUpdateWithoutPatronInput>
  }

  export type StudentUpdateWithoutPatronInput = {
    studentDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    studentSemester?: NullableIntFieldUpdateOperationsInput | number | null
    studentRollNo?: NullableIntFieldUpdateOperationsInput | number | null
    studentEnrollmentNumber?: NullableIntFieldUpdateOperationsInput | number | null
    studentProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    studentYear?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type StudentUncheckedUpdateWithoutPatronInput = {
    studentId?: IntFieldUpdateOperationsInput | number
    studentDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    studentSemester?: NullableIntFieldUpdateOperationsInput | number | null
    studentRollNo?: NullableIntFieldUpdateOperationsInput | number | null
    studentEnrollmentNumber?: NullableIntFieldUpdateOperationsInput | number | null
    studentProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    studentYear?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type FacultyUpsertWithoutPatronInput = {
    update: XOR<FacultyUpdateWithoutPatronInput, FacultyUncheckedUpdateWithoutPatronInput>
    create: XOR<FacultyCreateWithoutPatronInput, FacultyUncheckedCreateWithoutPatronInput>
    where?: FacultyWhereInput
  }

  export type FacultyUpdateToOneWithWhereWithoutPatronInput = {
    where?: FacultyWhereInput
    data: XOR<FacultyUpdateWithoutPatronInput, FacultyUncheckedUpdateWithoutPatronInput>
  }

  export type FacultyUpdateWithoutPatronInput = {
    facultyDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    facultyProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    facultyDesignation?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FacultyUncheckedUpdateWithoutPatronInput = {
    facultyId?: IntFieldUpdateOperationsInput | number
    facultyDepartment?: NullableStringFieldUpdateOperationsInput | string | null
    facultyProfileImage?: NullableStringFieldUpdateOperationsInput | string | null
    facultyDesignation?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TransactionUpsertWithWhereUniqueWithoutPatronInput = {
    where: TransactionWhereUniqueInput
    update: XOR<TransactionUpdateWithoutPatronInput, TransactionUncheckedUpdateWithoutPatronInput>
    create: XOR<TransactionCreateWithoutPatronInput, TransactionUncheckedCreateWithoutPatronInput>
  }

  export type TransactionUpdateWithWhereUniqueWithoutPatronInput = {
    where: TransactionWhereUniqueInput
    data: XOR<TransactionUpdateWithoutPatronInput, TransactionUncheckedUpdateWithoutPatronInput>
  }

  export type TransactionUpdateManyWithWhereWithoutPatronInput = {
    where: TransactionScalarWhereInput
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyWithoutPatronInput>
  }

  export type TransactionScalarWhereInput = {
    AND?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
    OR?: TransactionScalarWhereInput[]
    NOT?: TransactionScalarWhereInput | TransactionScalarWhereInput[]
    transactionId?: IntFilter<"Transaction"> | number
    borrowedAt?: DateTimeFilter<"Transaction"> | Date | string
    returnedAt?: DateTimeNullableFilter<"Transaction"> | Date | string | null
    dueDate?: DateTimeFilter<"Transaction"> | Date | string
    isReturned?: BoolFilter<"Transaction"> | boolean
    finePaid?: FloatNullableFilter<"Transaction"> | number | null
    notes?: StringNullableFilter<"Transaction"> | string | null
    itemId?: IntFilter<"Transaction"> | number
    patronId?: IntFilter<"Transaction"> | number
    processedById?: IntNullableFilter<"Transaction"> | number | null
  }

  export type ReservationUpsertWithWhereUniqueWithoutPatronInput = {
    where: ReservationWhereUniqueInput
    update: XOR<ReservationUpdateWithoutPatronInput, ReservationUncheckedUpdateWithoutPatronInput>
    create: XOR<ReservationCreateWithoutPatronInput, ReservationUncheckedCreateWithoutPatronInput>
  }

  export type ReservationUpdateWithWhereUniqueWithoutPatronInput = {
    where: ReservationWhereUniqueInput
    data: XOR<ReservationUpdateWithoutPatronInput, ReservationUncheckedUpdateWithoutPatronInput>
  }

  export type ReservationUpdateManyWithWhereWithoutPatronInput = {
    where: ReservationScalarWhereInput
    data: XOR<ReservationUpdateManyMutationInput, ReservationUncheckedUpdateManyWithoutPatronInput>
  }

  export type ReservationScalarWhereInput = {
    AND?: ReservationScalarWhereInput | ReservationScalarWhereInput[]
    OR?: ReservationScalarWhereInput[]
    NOT?: ReservationScalarWhereInput | ReservationScalarWhereInput[]
    reservationId?: IntFilter<"Reservation"> | number
    reservedAt?: DateTimeFilter<"Reservation"> | Date | string
    expiresAt?: DateTimeFilter<"Reservation"> | Date | string
    isActive?: BoolFilter<"Reservation"> | boolean
    itemId?: IntFilter<"Reservation"> | number
    patronId?: IntFilter<"Reservation"> | number
  }

  export type FineUpsertWithWhereUniqueWithoutPatronInput = {
    where: FineWhereUniqueInput
    update: XOR<FineUpdateWithoutPatronInput, FineUncheckedUpdateWithoutPatronInput>
    create: XOR<FineCreateWithoutPatronInput, FineUncheckedCreateWithoutPatronInput>
  }

  export type FineUpdateWithWhereUniqueWithoutPatronInput = {
    where: FineWhereUniqueInput
    data: XOR<FineUpdateWithoutPatronInput, FineUncheckedUpdateWithoutPatronInput>
  }

  export type FineUpdateManyWithWhereWithoutPatronInput = {
    where: FineScalarWhereInput
    data: XOR<FineUpdateManyMutationInput, FineUncheckedUpdateManyWithoutPatronInput>
  }

  export type FineScalarWhereInput = {
    AND?: FineScalarWhereInput | FineScalarWhereInput[]
    OR?: FineScalarWhereInput[]
    NOT?: FineScalarWhereInput | FineScalarWhereInput[]
    fineId?: IntFilter<"Fine"> | number
    amount?: FloatFilter<"Fine"> | number
    reason?: StringFilter<"Fine"> | string
    isPaid?: BoolFilter<"Fine"> | boolean
    paidAt?: DateTimeNullableFilter<"Fine"> | Date | string | null
    createdAt?: DateTimeFilter<"Fine"> | Date | string
    updatedAt?: DateTimeFilter<"Fine"> | Date | string
    patronId?: IntFilter<"Fine"> | number
    transactionId?: IntNullableFilter<"Fine"> | number | null
  }

  export type NotificationUpsertWithWhereUniqueWithoutPatronInput = {
    where: NotificationWhereUniqueInput
    update: XOR<NotificationUpdateWithoutPatronInput, NotificationUncheckedUpdateWithoutPatronInput>
    create: XOR<NotificationCreateWithoutPatronInput, NotificationUncheckedCreateWithoutPatronInput>
  }

  export type NotificationUpdateWithWhereUniqueWithoutPatronInput = {
    where: NotificationWhereUniqueInput
    data: XOR<NotificationUpdateWithoutPatronInput, NotificationUncheckedUpdateWithoutPatronInput>
  }

  export type NotificationUpdateManyWithWhereWithoutPatronInput = {
    where: NotificationScalarWhereInput
    data: XOR<NotificationUpdateManyMutationInput, NotificationUncheckedUpdateManyWithoutPatronInput>
  }

  export type NotificationScalarWhereInput = {
    AND?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
    OR?: NotificationScalarWhereInput[]
    NOT?: NotificationScalarWhereInput | NotificationScalarWhereInput[]
    notificationId?: IntFilter<"Notification"> | number
    title?: StringFilter<"Notification"> | string
    message?: StringFilter<"Notification"> | string
    type?: StringFilter<"Notification"> | string
    isRead?: BoolFilter<"Notification"> | boolean
    createdAt?: DateTimeFilter<"Notification"> | Date | string
    patronId?: IntFilter<"Notification"> | number
  }

  export type LibrarySettingsCreateWithoutUpdatedByInput = {
    librarySettingsId?: number
    borrowingLimit?: number
    loanPeriodDays?: number
    finePerDay?: number
    maxFineAmount?: number
    reservationExpiryDays?: number
    libraryName?: string
    libraryAddress?: string | null
    libraryPhone?: string | null
    libraryEmail?: string | null
    updatedAt?: Date | string
  }

  export type LibrarySettingsUncheckedCreateWithoutUpdatedByInput = {
    librarySettingsId?: number
    borrowingLimit?: number
    loanPeriodDays?: number
    finePerDay?: number
    maxFineAmount?: number
    reservationExpiryDays?: number
    libraryName?: string
    libraryAddress?: string | null
    libraryPhone?: string | null
    libraryEmail?: string | null
    updatedAt?: Date | string
  }

  export type LibrarySettingsCreateOrConnectWithoutUpdatedByInput = {
    where: LibrarySettingsWhereUniqueInput
    create: XOR<LibrarySettingsCreateWithoutUpdatedByInput, LibrarySettingsUncheckedCreateWithoutUpdatedByInput>
  }

  export type LibrarySettingsCreateManyUpdatedByInputEnvelope = {
    data: LibrarySettingsCreateManyUpdatedByInput | LibrarySettingsCreateManyUpdatedByInput[]
    skipDuplicates?: boolean
  }

  export type LibrarySettingsUpsertWithWhereUniqueWithoutUpdatedByInput = {
    where: LibrarySettingsWhereUniqueInput
    update: XOR<LibrarySettingsUpdateWithoutUpdatedByInput, LibrarySettingsUncheckedUpdateWithoutUpdatedByInput>
    create: XOR<LibrarySettingsCreateWithoutUpdatedByInput, LibrarySettingsUncheckedCreateWithoutUpdatedByInput>
  }

  export type LibrarySettingsUpdateWithWhereUniqueWithoutUpdatedByInput = {
    where: LibrarySettingsWhereUniqueInput
    data: XOR<LibrarySettingsUpdateWithoutUpdatedByInput, LibrarySettingsUncheckedUpdateWithoutUpdatedByInput>
  }

  export type LibrarySettingsUpdateManyWithWhereWithoutUpdatedByInput = {
    where: LibrarySettingsScalarWhereInput
    data: XOR<LibrarySettingsUpdateManyMutationInput, LibrarySettingsUncheckedUpdateManyWithoutUpdatedByInput>
  }

  export type LibrarySettingsScalarWhereInput = {
    AND?: LibrarySettingsScalarWhereInput | LibrarySettingsScalarWhereInput[]
    OR?: LibrarySettingsScalarWhereInput[]
    NOT?: LibrarySettingsScalarWhereInput | LibrarySettingsScalarWhereInput[]
    librarySettingsId?: IntFilter<"LibrarySettings"> | number
    borrowingLimit?: IntFilter<"LibrarySettings"> | number
    loanPeriodDays?: IntFilter<"LibrarySettings"> | number
    finePerDay?: FloatFilter<"LibrarySettings"> | number
    maxFineAmount?: FloatFilter<"LibrarySettings"> | number
    reservationExpiryDays?: IntFilter<"LibrarySettings"> | number
    libraryName?: StringFilter<"LibrarySettings"> | string
    libraryAddress?: StringNullableFilter<"LibrarySettings"> | string | null
    libraryPhone?: StringNullableFilter<"LibrarySettings"> | string | null
    libraryEmail?: StringNullableFilter<"LibrarySettings"> | string | null
    updatedAt?: DateTimeFilter<"LibrarySettings"> | Date | string
    updatedByAdminId?: IntNullableFilter<"LibrarySettings"> | number | null
  }

  export type TransactionCreateWithoutProcessedByInput = {
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    item: ItemCreateNestedOneWithoutTransactionsInput
    patron: PatronCreateNestedOneWithoutBorrowedItemsInput
    fines?: FineCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutProcessedByInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    itemId: number
    patronId: number
    fines?: FineUncheckedCreateNestedManyWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutProcessedByInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutProcessedByInput, TransactionUncheckedCreateWithoutProcessedByInput>
  }

  export type TransactionCreateManyProcessedByInputEnvelope = {
    data: TransactionCreateManyProcessedByInput | TransactionCreateManyProcessedByInput[]
    skipDuplicates?: boolean
  }

  export type TransactionUpsertWithWhereUniqueWithoutProcessedByInput = {
    where: TransactionWhereUniqueInput
    update: XOR<TransactionUpdateWithoutProcessedByInput, TransactionUncheckedUpdateWithoutProcessedByInput>
    create: XOR<TransactionCreateWithoutProcessedByInput, TransactionUncheckedCreateWithoutProcessedByInput>
  }

  export type TransactionUpdateWithWhereUniqueWithoutProcessedByInput = {
    where: TransactionWhereUniqueInput
    data: XOR<TransactionUpdateWithoutProcessedByInput, TransactionUncheckedUpdateWithoutProcessedByInput>
  }

  export type TransactionUpdateManyWithWhereWithoutProcessedByInput = {
    where: TransactionScalarWhereInput
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyWithoutProcessedByInput>
  }

  export type PatronCreateWithoutStudentProfileInput = {
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    facultyProfile?: FacultyCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionCreateNestedManyWithoutPatronInput
    reservations?: ReservationCreateNestedManyWithoutPatronInput
    fines?: FineCreateNestedManyWithoutPatronInput
    notifications?: NotificationCreateNestedManyWithoutPatronInput
  }

  export type PatronUncheckedCreateWithoutStudentProfileInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    facultyProfile?: FacultyUncheckedCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionUncheckedCreateNestedManyWithoutPatronInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutPatronInput
    fines?: FineUncheckedCreateNestedManyWithoutPatronInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutPatronInput
  }

  export type PatronCreateOrConnectWithoutStudentProfileInput = {
    where: PatronWhereUniqueInput
    create: XOR<PatronCreateWithoutStudentProfileInput, PatronUncheckedCreateWithoutStudentProfileInput>
  }

  export type PatronUpsertWithoutStudentProfileInput = {
    update: XOR<PatronUpdateWithoutStudentProfileInput, PatronUncheckedUpdateWithoutStudentProfileInput>
    create: XOR<PatronCreateWithoutStudentProfileInput, PatronUncheckedCreateWithoutStudentProfileInput>
    where?: PatronWhereInput
  }

  export type PatronUpdateToOneWithWhereWithoutStudentProfileInput = {
    where?: PatronWhereInput
    data: XOR<PatronUpdateWithoutStudentProfileInput, PatronUncheckedUpdateWithoutStudentProfileInput>
  }

  export type PatronUpdateWithoutStudentProfileInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    facultyProfile?: FacultyUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUpdateManyWithoutPatronNestedInput
    fines?: FineUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUpdateManyWithoutPatronNestedInput
  }

  export type PatronUncheckedUpdateWithoutStudentProfileInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    facultyProfile?: FacultyUncheckedUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUncheckedUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutPatronNestedInput
    fines?: FineUncheckedUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutPatronNestedInput
  }

  export type PatronCreateWithoutFacultyProfileInput = {
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionCreateNestedManyWithoutPatronInput
    reservations?: ReservationCreateNestedManyWithoutPatronInput
    fines?: FineCreateNestedManyWithoutPatronInput
    notifications?: NotificationCreateNestedManyWithoutPatronInput
  }

  export type PatronUncheckedCreateWithoutFacultyProfileInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentUncheckedCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionUncheckedCreateNestedManyWithoutPatronInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutPatronInput
    fines?: FineUncheckedCreateNestedManyWithoutPatronInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutPatronInput
  }

  export type PatronCreateOrConnectWithoutFacultyProfileInput = {
    where: PatronWhereUniqueInput
    create: XOR<PatronCreateWithoutFacultyProfileInput, PatronUncheckedCreateWithoutFacultyProfileInput>
  }

  export type PatronUpsertWithoutFacultyProfileInput = {
    update: XOR<PatronUpdateWithoutFacultyProfileInput, PatronUncheckedUpdateWithoutFacultyProfileInput>
    create: XOR<PatronCreateWithoutFacultyProfileInput, PatronUncheckedCreateWithoutFacultyProfileInput>
    where?: PatronWhereInput
  }

  export type PatronUpdateToOneWithWhereWithoutFacultyProfileInput = {
    where?: PatronWhereInput
    data: XOR<PatronUpdateWithoutFacultyProfileInput, PatronUncheckedUpdateWithoutFacultyProfileInput>
  }

  export type PatronUpdateWithoutFacultyProfileInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUpdateManyWithoutPatronNestedInput
    fines?: FineUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUpdateManyWithoutPatronNestedInput
  }

  export type PatronUncheckedUpdateWithoutFacultyProfileInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUncheckedUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUncheckedUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutPatronNestedInput
    fines?: FineUncheckedUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutPatronNestedInput
  }

  export type ItemCreateWithoutCategoryInput = {
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionCreateNestedManyWithoutItemInput
    reservations?: ReservationCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutCategoryInput = {
    itemId?: number
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: TransactionUncheckedCreateNestedManyWithoutItemInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutCategoryInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutCategoryInput, ItemUncheckedCreateWithoutCategoryInput>
  }

  export type ItemCreateManyCategoryInputEnvelope = {
    data: ItemCreateManyCategoryInput | ItemCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type ItemUpsertWithWhereUniqueWithoutCategoryInput = {
    where: ItemWhereUniqueInput
    update: XOR<ItemUpdateWithoutCategoryInput, ItemUncheckedUpdateWithoutCategoryInput>
    create: XOR<ItemCreateWithoutCategoryInput, ItemUncheckedCreateWithoutCategoryInput>
  }

  export type ItemUpdateWithWhereUniqueWithoutCategoryInput = {
    where: ItemWhereUniqueInput
    data: XOR<ItemUpdateWithoutCategoryInput, ItemUncheckedUpdateWithoutCategoryInput>
  }

  export type ItemUpdateManyWithWhereWithoutCategoryInput = {
    where: ItemScalarWhereInput
    data: XOR<ItemUpdateManyMutationInput, ItemUncheckedUpdateManyWithoutCategoryInput>
  }

  export type ItemScalarWhereInput = {
    AND?: ItemScalarWhereInput | ItemScalarWhereInput[]
    OR?: ItemScalarWhereInput[]
    NOT?: ItemScalarWhereInput | ItemScalarWhereInput[]
    itemId?: IntFilter<"Item"> | number
    title?: StringFilter<"Item"> | string
    author?: StringFilter<"Item"> | string
    isbn?: StringNullableFilter<"Item"> | string | null
    subject?: StringNullableFilter<"Item"> | string | null
    keywords?: StringNullableFilter<"Item"> | string | null
    itemType?: StringFilter<"Item"> | string
    price?: FloatFilter<"Item"> | number
    imageUrl?: StringNullableFilter<"Item"> | string | null
    totalCopies?: IntFilter<"Item"> | number
    availableCopies?: IntFilter<"Item"> | number
    isVisible?: BoolFilter<"Item"> | boolean
    description?: StringNullableFilter<"Item"> | string | null
    publicationYear?: IntNullableFilter<"Item"> | number | null
    publisher?: StringNullableFilter<"Item"> | string | null
    language?: StringNullableFilter<"Item"> | string | null
    location?: StringNullableFilter<"Item"> | string | null
    createdAt?: DateTimeFilter<"Item"> | Date | string
    updatedAt?: DateTimeFilter<"Item"> | Date | string
    categoryId?: IntNullableFilter<"Item"> | number | null
  }

  export type CategoryCreateWithoutItemsInput = {
    categoryName: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUncheckedCreateWithoutItemsInput = {
    categoryId?: number
    categoryName: string
    description?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryCreateOrConnectWithoutItemsInput = {
    where: CategoryWhereUniqueInput
    create: XOR<CategoryCreateWithoutItemsInput, CategoryUncheckedCreateWithoutItemsInput>
  }

  export type TransactionCreateWithoutItemInput = {
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    patron: PatronCreateNestedOneWithoutBorrowedItemsInput
    processedBy?: LibrarianCreateNestedOneWithoutProcessedTransactionsInput
    fines?: FineCreateNestedManyWithoutTransactionInput
  }

  export type TransactionUncheckedCreateWithoutItemInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    patronId: number
    processedById?: number | null
    fines?: FineUncheckedCreateNestedManyWithoutTransactionInput
  }

  export type TransactionCreateOrConnectWithoutItemInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutItemInput, TransactionUncheckedCreateWithoutItemInput>
  }

  export type TransactionCreateManyItemInputEnvelope = {
    data: TransactionCreateManyItemInput | TransactionCreateManyItemInput[]
    skipDuplicates?: boolean
  }

  export type ReservationCreateWithoutItemInput = {
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    patron: PatronCreateNestedOneWithoutReservationsInput
  }

  export type ReservationUncheckedCreateWithoutItemInput = {
    reservationId?: number
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    patronId: number
  }

  export type ReservationCreateOrConnectWithoutItemInput = {
    where: ReservationWhereUniqueInput
    create: XOR<ReservationCreateWithoutItemInput, ReservationUncheckedCreateWithoutItemInput>
  }

  export type ReservationCreateManyItemInputEnvelope = {
    data: ReservationCreateManyItemInput | ReservationCreateManyItemInput[]
    skipDuplicates?: boolean
  }

  export type CategoryUpsertWithoutItemsInput = {
    update: XOR<CategoryUpdateWithoutItemsInput, CategoryUncheckedUpdateWithoutItemsInput>
    create: XOR<CategoryCreateWithoutItemsInput, CategoryUncheckedCreateWithoutItemsInput>
    where?: CategoryWhereInput
  }

  export type CategoryUpdateToOneWithWhereWithoutItemsInput = {
    where?: CategoryWhereInput
    data: XOR<CategoryUpdateWithoutItemsInput, CategoryUncheckedUpdateWithoutItemsInput>
  }

  export type CategoryUpdateWithoutItemsInput = {
    categoryName?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUncheckedUpdateWithoutItemsInput = {
    categoryId?: IntFieldUpdateOperationsInput | number
    categoryName?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionUpsertWithWhereUniqueWithoutItemInput = {
    where: TransactionWhereUniqueInput
    update: XOR<TransactionUpdateWithoutItemInput, TransactionUncheckedUpdateWithoutItemInput>
    create: XOR<TransactionCreateWithoutItemInput, TransactionUncheckedCreateWithoutItemInput>
  }

  export type TransactionUpdateWithWhereUniqueWithoutItemInput = {
    where: TransactionWhereUniqueInput
    data: XOR<TransactionUpdateWithoutItemInput, TransactionUncheckedUpdateWithoutItemInput>
  }

  export type TransactionUpdateManyWithWhereWithoutItemInput = {
    where: TransactionScalarWhereInput
    data: XOR<TransactionUpdateManyMutationInput, TransactionUncheckedUpdateManyWithoutItemInput>
  }

  export type ReservationUpsertWithWhereUniqueWithoutItemInput = {
    where: ReservationWhereUniqueInput
    update: XOR<ReservationUpdateWithoutItemInput, ReservationUncheckedUpdateWithoutItemInput>
    create: XOR<ReservationCreateWithoutItemInput, ReservationUncheckedCreateWithoutItemInput>
  }

  export type ReservationUpdateWithWhereUniqueWithoutItemInput = {
    where: ReservationWhereUniqueInput
    data: XOR<ReservationUpdateWithoutItemInput, ReservationUncheckedUpdateWithoutItemInput>
  }

  export type ReservationUpdateManyWithWhereWithoutItemInput = {
    where: ReservationScalarWhereInput
    data: XOR<ReservationUpdateManyMutationInput, ReservationUncheckedUpdateManyWithoutItemInput>
  }

  export type ItemCreateWithoutTransactionsInput = {
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    category?: CategoryCreateNestedOneWithoutItemsInput
    reservations?: ReservationCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutTransactionsInput = {
    itemId?: number
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId?: number | null
    reservations?: ReservationUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutTransactionsInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutTransactionsInput, ItemUncheckedCreateWithoutTransactionsInput>
  }

  export type PatronCreateWithoutBorrowedItemsInput = {
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyCreateNestedOneWithoutPatronInput
    reservations?: ReservationCreateNestedManyWithoutPatronInput
    fines?: FineCreateNestedManyWithoutPatronInput
    notifications?: NotificationCreateNestedManyWithoutPatronInput
  }

  export type PatronUncheckedCreateWithoutBorrowedItemsInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentUncheckedCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyUncheckedCreateNestedOneWithoutPatronInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutPatronInput
    fines?: FineUncheckedCreateNestedManyWithoutPatronInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutPatronInput
  }

  export type PatronCreateOrConnectWithoutBorrowedItemsInput = {
    where: PatronWhereUniqueInput
    create: XOR<PatronCreateWithoutBorrowedItemsInput, PatronUncheckedCreateWithoutBorrowedItemsInput>
  }

  export type LibrarianCreateWithoutProcessedTransactionsInput = {
    librarianEmail: string
    librarianPassword: string
    librarianFirstName: string
    librarianLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LibrarianUncheckedCreateWithoutProcessedTransactionsInput = {
    librarianId?: number
    librarianEmail: string
    librarianPassword: string
    librarianFirstName: string
    librarianLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LibrarianCreateOrConnectWithoutProcessedTransactionsInput = {
    where: LibrarianWhereUniqueInput
    create: XOR<LibrarianCreateWithoutProcessedTransactionsInput, LibrarianUncheckedCreateWithoutProcessedTransactionsInput>
  }

  export type FineCreateWithoutTransactionInput = {
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    patron: PatronCreateNestedOneWithoutFinesInput
  }

  export type FineUncheckedCreateWithoutTransactionInput = {
    fineId?: number
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    patronId: number
  }

  export type FineCreateOrConnectWithoutTransactionInput = {
    where: FineWhereUniqueInput
    create: XOR<FineCreateWithoutTransactionInput, FineUncheckedCreateWithoutTransactionInput>
  }

  export type FineCreateManyTransactionInputEnvelope = {
    data: FineCreateManyTransactionInput | FineCreateManyTransactionInput[]
    skipDuplicates?: boolean
  }

  export type ItemUpsertWithoutTransactionsInput = {
    update: XOR<ItemUpdateWithoutTransactionsInput, ItemUncheckedUpdateWithoutTransactionsInput>
    create: XOR<ItemCreateWithoutTransactionsInput, ItemUncheckedCreateWithoutTransactionsInput>
    where?: ItemWhereInput
  }

  export type ItemUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: ItemWhereInput
    data: XOR<ItemUpdateWithoutTransactionsInput, ItemUncheckedUpdateWithoutTransactionsInput>
  }

  export type ItemUpdateWithoutTransactionsInput = {
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: CategoryUpdateOneWithoutItemsNestedInput
    reservations?: ReservationUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutTransactionsInput = {
    itemId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: NullableIntFieldUpdateOperationsInput | number | null
    reservations?: ReservationUncheckedUpdateManyWithoutItemNestedInput
  }

  export type PatronUpsertWithoutBorrowedItemsInput = {
    update: XOR<PatronUpdateWithoutBorrowedItemsInput, PatronUncheckedUpdateWithoutBorrowedItemsInput>
    create: XOR<PatronCreateWithoutBorrowedItemsInput, PatronUncheckedCreateWithoutBorrowedItemsInput>
    where?: PatronWhereInput
  }

  export type PatronUpdateToOneWithWhereWithoutBorrowedItemsInput = {
    where?: PatronWhereInput
    data: XOR<PatronUpdateWithoutBorrowedItemsInput, PatronUncheckedUpdateWithoutBorrowedItemsInput>
  }

  export type PatronUpdateWithoutBorrowedItemsInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUpdateOneWithoutPatronNestedInput
    reservations?: ReservationUpdateManyWithoutPatronNestedInput
    fines?: FineUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUpdateManyWithoutPatronNestedInput
  }

  export type PatronUncheckedUpdateWithoutBorrowedItemsInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUncheckedUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUncheckedUpdateOneWithoutPatronNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutPatronNestedInput
    fines?: FineUncheckedUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutPatronNestedInput
  }

  export type LibrarianUpsertWithoutProcessedTransactionsInput = {
    update: XOR<LibrarianUpdateWithoutProcessedTransactionsInput, LibrarianUncheckedUpdateWithoutProcessedTransactionsInput>
    create: XOR<LibrarianCreateWithoutProcessedTransactionsInput, LibrarianUncheckedCreateWithoutProcessedTransactionsInput>
    where?: LibrarianWhereInput
  }

  export type LibrarianUpdateToOneWithWhereWithoutProcessedTransactionsInput = {
    where?: LibrarianWhereInput
    data: XOR<LibrarianUpdateWithoutProcessedTransactionsInput, LibrarianUncheckedUpdateWithoutProcessedTransactionsInput>
  }

  export type LibrarianUpdateWithoutProcessedTransactionsInput = {
    librarianEmail?: StringFieldUpdateOperationsInput | string
    librarianPassword?: StringFieldUpdateOperationsInput | string
    librarianFirstName?: StringFieldUpdateOperationsInput | string
    librarianLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibrarianUncheckedUpdateWithoutProcessedTransactionsInput = {
    librarianId?: IntFieldUpdateOperationsInput | number
    librarianEmail?: StringFieldUpdateOperationsInput | string
    librarianPassword?: StringFieldUpdateOperationsInput | string
    librarianFirstName?: StringFieldUpdateOperationsInput | string
    librarianLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FineUpsertWithWhereUniqueWithoutTransactionInput = {
    where: FineWhereUniqueInput
    update: XOR<FineUpdateWithoutTransactionInput, FineUncheckedUpdateWithoutTransactionInput>
    create: XOR<FineCreateWithoutTransactionInput, FineUncheckedCreateWithoutTransactionInput>
  }

  export type FineUpdateWithWhereUniqueWithoutTransactionInput = {
    where: FineWhereUniqueInput
    data: XOR<FineUpdateWithoutTransactionInput, FineUncheckedUpdateWithoutTransactionInput>
  }

  export type FineUpdateManyWithWhereWithoutTransactionInput = {
    where: FineScalarWhereInput
    data: XOR<FineUpdateManyMutationInput, FineUncheckedUpdateManyWithoutTransactionInput>
  }

  export type ItemCreateWithoutReservationsInput = {
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    category?: CategoryCreateNestedOneWithoutItemsInput
    transactions?: TransactionCreateNestedManyWithoutItemInput
  }

  export type ItemUncheckedCreateWithoutReservationsInput = {
    itemId?: number
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId?: number | null
    transactions?: TransactionUncheckedCreateNestedManyWithoutItemInput
  }

  export type ItemCreateOrConnectWithoutReservationsInput = {
    where: ItemWhereUniqueInput
    create: XOR<ItemCreateWithoutReservationsInput, ItemUncheckedCreateWithoutReservationsInput>
  }

  export type PatronCreateWithoutReservationsInput = {
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionCreateNestedManyWithoutPatronInput
    fines?: FineCreateNestedManyWithoutPatronInput
    notifications?: NotificationCreateNestedManyWithoutPatronInput
  }

  export type PatronUncheckedCreateWithoutReservationsInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentUncheckedCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyUncheckedCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionUncheckedCreateNestedManyWithoutPatronInput
    fines?: FineUncheckedCreateNestedManyWithoutPatronInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutPatronInput
  }

  export type PatronCreateOrConnectWithoutReservationsInput = {
    where: PatronWhereUniqueInput
    create: XOR<PatronCreateWithoutReservationsInput, PatronUncheckedCreateWithoutReservationsInput>
  }

  export type ItemUpsertWithoutReservationsInput = {
    update: XOR<ItemUpdateWithoutReservationsInput, ItemUncheckedUpdateWithoutReservationsInput>
    create: XOR<ItemCreateWithoutReservationsInput, ItemUncheckedCreateWithoutReservationsInput>
    where?: ItemWhereInput
  }

  export type ItemUpdateToOneWithWhereWithoutReservationsInput = {
    where?: ItemWhereInput
    data: XOR<ItemUpdateWithoutReservationsInput, ItemUncheckedUpdateWithoutReservationsInput>
  }

  export type ItemUpdateWithoutReservationsInput = {
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: CategoryUpdateOneWithoutItemsNestedInput
    transactions?: TransactionUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutReservationsInput = {
    itemId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: NullableIntFieldUpdateOperationsInput | number | null
    transactions?: TransactionUncheckedUpdateManyWithoutItemNestedInput
  }

  export type PatronUpsertWithoutReservationsInput = {
    update: XOR<PatronUpdateWithoutReservationsInput, PatronUncheckedUpdateWithoutReservationsInput>
    create: XOR<PatronCreateWithoutReservationsInput, PatronUncheckedCreateWithoutReservationsInput>
    where?: PatronWhereInput
  }

  export type PatronUpdateToOneWithWhereWithoutReservationsInput = {
    where?: PatronWhereInput
    data: XOR<PatronUpdateWithoutReservationsInput, PatronUncheckedUpdateWithoutReservationsInput>
  }

  export type PatronUpdateWithoutReservationsInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUpdateManyWithoutPatronNestedInput
    fines?: FineUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUpdateManyWithoutPatronNestedInput
  }

  export type PatronUncheckedUpdateWithoutReservationsInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUncheckedUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUncheckedUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUncheckedUpdateManyWithoutPatronNestedInput
    fines?: FineUncheckedUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutPatronNestedInput
  }

  export type PatronCreateWithoutFinesInput = {
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionCreateNestedManyWithoutPatronInput
    reservations?: ReservationCreateNestedManyWithoutPatronInput
    notifications?: NotificationCreateNestedManyWithoutPatronInput
  }

  export type PatronUncheckedCreateWithoutFinesInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentUncheckedCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyUncheckedCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionUncheckedCreateNestedManyWithoutPatronInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutPatronInput
    notifications?: NotificationUncheckedCreateNestedManyWithoutPatronInput
  }

  export type PatronCreateOrConnectWithoutFinesInput = {
    where: PatronWhereUniqueInput
    create: XOR<PatronCreateWithoutFinesInput, PatronUncheckedCreateWithoutFinesInput>
  }

  export type TransactionCreateWithoutFinesInput = {
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    item: ItemCreateNestedOneWithoutTransactionsInput
    patron: PatronCreateNestedOneWithoutBorrowedItemsInput
    processedBy?: LibrarianCreateNestedOneWithoutProcessedTransactionsInput
  }

  export type TransactionUncheckedCreateWithoutFinesInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    itemId: number
    patronId: number
    processedById?: number | null
  }

  export type TransactionCreateOrConnectWithoutFinesInput = {
    where: TransactionWhereUniqueInput
    create: XOR<TransactionCreateWithoutFinesInput, TransactionUncheckedCreateWithoutFinesInput>
  }

  export type PatronUpsertWithoutFinesInput = {
    update: XOR<PatronUpdateWithoutFinesInput, PatronUncheckedUpdateWithoutFinesInput>
    create: XOR<PatronCreateWithoutFinesInput, PatronUncheckedCreateWithoutFinesInput>
    where?: PatronWhereInput
  }

  export type PatronUpdateToOneWithWhereWithoutFinesInput = {
    where?: PatronWhereInput
    data: XOR<PatronUpdateWithoutFinesInput, PatronUncheckedUpdateWithoutFinesInput>
  }

  export type PatronUpdateWithoutFinesInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUpdateManyWithoutPatronNestedInput
  }

  export type PatronUncheckedUpdateWithoutFinesInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUncheckedUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUncheckedUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUncheckedUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutPatronNestedInput
    notifications?: NotificationUncheckedUpdateManyWithoutPatronNestedInput
  }

  export type TransactionUpsertWithoutFinesInput = {
    update: XOR<TransactionUpdateWithoutFinesInput, TransactionUncheckedUpdateWithoutFinesInput>
    create: XOR<TransactionCreateWithoutFinesInput, TransactionUncheckedCreateWithoutFinesInput>
    where?: TransactionWhereInput
  }

  export type TransactionUpdateToOneWithWhereWithoutFinesInput = {
    where?: TransactionWhereInput
    data: XOR<TransactionUpdateWithoutFinesInput, TransactionUncheckedUpdateWithoutFinesInput>
  }

  export type TransactionUpdateWithoutFinesInput = {
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    item?: ItemUpdateOneRequiredWithoutTransactionsNestedInput
    patron?: PatronUpdateOneRequiredWithoutBorrowedItemsNestedInput
    processedBy?: LibrarianUpdateOneWithoutProcessedTransactionsNestedInput
  }

  export type TransactionUncheckedUpdateWithoutFinesInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    itemId?: IntFieldUpdateOperationsInput | number
    patronId?: IntFieldUpdateOperationsInput | number
    processedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type PatronCreateWithoutNotificationsInput = {
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionCreateNestedManyWithoutPatronInput
    reservations?: ReservationCreateNestedManyWithoutPatronInput
    fines?: FineCreateNestedManyWithoutPatronInput
  }

  export type PatronUncheckedCreateWithoutNotificationsInput = {
    patronId?: number
    patronEmail: string
    patronPassword: string
    patronFirstName: string
    patronLastName: string
    isStudent?: boolean
    isFaculty?: boolean
    isActive?: boolean
    patronCreatedAt?: Date | string
    patronUpdatedAt?: Date | string
    studentProfile?: StudentUncheckedCreateNestedOneWithoutPatronInput
    facultyProfile?: FacultyUncheckedCreateNestedOneWithoutPatronInput
    borrowedItems?: TransactionUncheckedCreateNestedManyWithoutPatronInput
    reservations?: ReservationUncheckedCreateNestedManyWithoutPatronInput
    fines?: FineUncheckedCreateNestedManyWithoutPatronInput
  }

  export type PatronCreateOrConnectWithoutNotificationsInput = {
    where: PatronWhereUniqueInput
    create: XOR<PatronCreateWithoutNotificationsInput, PatronUncheckedCreateWithoutNotificationsInput>
  }

  export type PatronUpsertWithoutNotificationsInput = {
    update: XOR<PatronUpdateWithoutNotificationsInput, PatronUncheckedUpdateWithoutNotificationsInput>
    create: XOR<PatronCreateWithoutNotificationsInput, PatronUncheckedCreateWithoutNotificationsInput>
    where?: PatronWhereInput
  }

  export type PatronUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: PatronWhereInput
    data: XOR<PatronUpdateWithoutNotificationsInput, PatronUncheckedUpdateWithoutNotificationsInput>
  }

  export type PatronUpdateWithoutNotificationsInput = {
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUpdateManyWithoutPatronNestedInput
    fines?: FineUpdateManyWithoutPatronNestedInput
  }

  export type PatronUncheckedUpdateWithoutNotificationsInput = {
    patronId?: IntFieldUpdateOperationsInput | number
    patronEmail?: StringFieldUpdateOperationsInput | string
    patronPassword?: StringFieldUpdateOperationsInput | string
    patronFirstName?: StringFieldUpdateOperationsInput | string
    patronLastName?: StringFieldUpdateOperationsInput | string
    isStudent?: BoolFieldUpdateOperationsInput | boolean
    isFaculty?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronCreatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronUpdatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentProfile?: StudentUncheckedUpdateOneWithoutPatronNestedInput
    facultyProfile?: FacultyUncheckedUpdateOneWithoutPatronNestedInput
    borrowedItems?: TransactionUncheckedUpdateManyWithoutPatronNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutPatronNestedInput
    fines?: FineUncheckedUpdateManyWithoutPatronNestedInput
  }

  export type AdminCreateWithoutUpdatedSettingsInput = {
    adminEmail: string
    adminPassword: string
    adminFirstName: string
    adminLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminUncheckedCreateWithoutUpdatedSettingsInput = {
    adminId?: number
    adminEmail: string
    adminPassword: string
    adminFirstName: string
    adminLastName: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AdminCreateOrConnectWithoutUpdatedSettingsInput = {
    where: AdminWhereUniqueInput
    create: XOR<AdminCreateWithoutUpdatedSettingsInput, AdminUncheckedCreateWithoutUpdatedSettingsInput>
  }

  export type AdminUpsertWithoutUpdatedSettingsInput = {
    update: XOR<AdminUpdateWithoutUpdatedSettingsInput, AdminUncheckedUpdateWithoutUpdatedSettingsInput>
    create: XOR<AdminCreateWithoutUpdatedSettingsInput, AdminUncheckedCreateWithoutUpdatedSettingsInput>
    where?: AdminWhereInput
  }

  export type AdminUpdateToOneWithWhereWithoutUpdatedSettingsInput = {
    where?: AdminWhereInput
    data: XOR<AdminUpdateWithoutUpdatedSettingsInput, AdminUncheckedUpdateWithoutUpdatedSettingsInput>
  }

  export type AdminUpdateWithoutUpdatedSettingsInput = {
    adminEmail?: StringFieldUpdateOperationsInput | string
    adminPassword?: StringFieldUpdateOperationsInput | string
    adminFirstName?: StringFieldUpdateOperationsInput | string
    adminLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AdminUncheckedUpdateWithoutUpdatedSettingsInput = {
    adminId?: IntFieldUpdateOperationsInput | number
    adminEmail?: StringFieldUpdateOperationsInput | string
    adminPassword?: StringFieldUpdateOperationsInput | string
    adminFirstName?: StringFieldUpdateOperationsInput | string
    adminLastName?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateManyPatronInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    itemId: number
    processedById?: number | null
  }

  export type ReservationCreateManyPatronInput = {
    reservationId?: number
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    itemId: number
  }

  export type FineCreateManyPatronInput = {
    fineId?: number
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactionId?: number | null
  }

  export type NotificationCreateManyPatronInput = {
    notificationId?: number
    title: string
    message: string
    type: string
    isRead?: boolean
    createdAt?: Date | string
  }

  export type TransactionUpdateWithoutPatronInput = {
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    item?: ItemUpdateOneRequiredWithoutTransactionsNestedInput
    processedBy?: LibrarianUpdateOneWithoutProcessedTransactionsNestedInput
    fines?: FineUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutPatronInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    itemId?: IntFieldUpdateOperationsInput | number
    processedById?: NullableIntFieldUpdateOperationsInput | number | null
    fines?: FineUncheckedUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateManyWithoutPatronInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    itemId?: IntFieldUpdateOperationsInput | number
    processedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReservationUpdateWithoutPatronInput = {
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    item?: ItemUpdateOneRequiredWithoutReservationsNestedInput
  }

  export type ReservationUncheckedUpdateWithoutPatronInput = {
    reservationId?: IntFieldUpdateOperationsInput | number
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    itemId?: IntFieldUpdateOperationsInput | number
  }

  export type ReservationUncheckedUpdateManyWithoutPatronInput = {
    reservationId?: IntFieldUpdateOperationsInput | number
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    itemId?: IntFieldUpdateOperationsInput | number
  }

  export type FineUpdateWithoutPatronInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaction?: TransactionUpdateOneWithoutFinesNestedInput
  }

  export type FineUncheckedUpdateWithoutPatronInput = {
    fineId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type FineUncheckedUpdateManyWithoutPatronInput = {
    fineId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactionId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type NotificationUpdateWithoutPatronInput = {
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NotificationUncheckedUpdateWithoutPatronInput = {
    notificationId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NotificationUncheckedUpdateManyWithoutPatronInput = {
    notificationId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    isRead?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibrarySettingsCreateManyUpdatedByInput = {
    librarySettingsId?: number
    borrowingLimit?: number
    loanPeriodDays?: number
    finePerDay?: number
    maxFineAmount?: number
    reservationExpiryDays?: number
    libraryName?: string
    libraryAddress?: string | null
    libraryPhone?: string | null
    libraryEmail?: string | null
    updatedAt?: Date | string
  }

  export type LibrarySettingsUpdateWithoutUpdatedByInput = {
    librarySettingsId?: IntFieldUpdateOperationsInput | number
    borrowingLimit?: IntFieldUpdateOperationsInput | number
    loanPeriodDays?: IntFieldUpdateOperationsInput | number
    finePerDay?: FloatFieldUpdateOperationsInput | number
    maxFineAmount?: FloatFieldUpdateOperationsInput | number
    reservationExpiryDays?: IntFieldUpdateOperationsInput | number
    libraryName?: StringFieldUpdateOperationsInput | string
    libraryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    libraryPhone?: NullableStringFieldUpdateOperationsInput | string | null
    libraryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibrarySettingsUncheckedUpdateWithoutUpdatedByInput = {
    librarySettingsId?: IntFieldUpdateOperationsInput | number
    borrowingLimit?: IntFieldUpdateOperationsInput | number
    loanPeriodDays?: IntFieldUpdateOperationsInput | number
    finePerDay?: FloatFieldUpdateOperationsInput | number
    maxFineAmount?: FloatFieldUpdateOperationsInput | number
    reservationExpiryDays?: IntFieldUpdateOperationsInput | number
    libraryName?: StringFieldUpdateOperationsInput | string
    libraryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    libraryPhone?: NullableStringFieldUpdateOperationsInput | string | null
    libraryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibrarySettingsUncheckedUpdateManyWithoutUpdatedByInput = {
    librarySettingsId?: IntFieldUpdateOperationsInput | number
    borrowingLimit?: IntFieldUpdateOperationsInput | number
    loanPeriodDays?: IntFieldUpdateOperationsInput | number
    finePerDay?: FloatFieldUpdateOperationsInput | number
    maxFineAmount?: FloatFieldUpdateOperationsInput | number
    reservationExpiryDays?: IntFieldUpdateOperationsInput | number
    libraryName?: StringFieldUpdateOperationsInput | string
    libraryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    libraryPhone?: NullableStringFieldUpdateOperationsInput | string | null
    libraryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateManyProcessedByInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    itemId: number
    patronId: number
  }

  export type TransactionUpdateWithoutProcessedByInput = {
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    item?: ItemUpdateOneRequiredWithoutTransactionsNestedInput
    patron?: PatronUpdateOneRequiredWithoutBorrowedItemsNestedInput
    fines?: FineUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutProcessedByInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    itemId?: IntFieldUpdateOperationsInput | number
    patronId?: IntFieldUpdateOperationsInput | number
    fines?: FineUncheckedUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateManyWithoutProcessedByInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    itemId?: IntFieldUpdateOperationsInput | number
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type ItemCreateManyCategoryInput = {
    itemId?: number
    title: string
    author: string
    isbn?: string | null
    subject?: string | null
    keywords?: string | null
    itemType: string
    price: number
    imageUrl?: string | null
    totalCopies?: number
    availableCopies?: number
    isVisible?: boolean
    description?: string | null
    publicationYear?: number | null
    publisher?: string | null
    language?: string | null
    location?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ItemUpdateWithoutCategoryInput = {
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUpdateManyWithoutItemNestedInput
    reservations?: ReservationUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateWithoutCategoryInput = {
    itemId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: TransactionUncheckedUpdateManyWithoutItemNestedInput
    reservations?: ReservationUncheckedUpdateManyWithoutItemNestedInput
  }

  export type ItemUncheckedUpdateManyWithoutCategoryInput = {
    itemId?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    isbn?: NullableStringFieldUpdateOperationsInput | string | null
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    keywords?: NullableStringFieldUpdateOperationsInput | string | null
    itemType?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    totalCopies?: IntFieldUpdateOperationsInput | number
    availableCopies?: IntFieldUpdateOperationsInput | number
    isVisible?: BoolFieldUpdateOperationsInput | boolean
    description?: NullableStringFieldUpdateOperationsInput | string | null
    publicationYear?: NullableIntFieldUpdateOperationsInput | number | null
    publisher?: NullableStringFieldUpdateOperationsInput | string | null
    language?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TransactionCreateManyItemInput = {
    transactionId?: number
    borrowedAt?: Date | string
    returnedAt?: Date | string | null
    dueDate: Date | string
    isReturned?: boolean
    finePaid?: number | null
    notes?: string | null
    patronId: number
    processedById?: number | null
  }

  export type ReservationCreateManyItemInput = {
    reservationId?: number
    reservedAt?: Date | string
    expiresAt: Date | string
    isActive?: boolean
    patronId: number
  }

  export type TransactionUpdateWithoutItemInput = {
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    patron?: PatronUpdateOneRequiredWithoutBorrowedItemsNestedInput
    processedBy?: LibrarianUpdateOneWithoutProcessedTransactionsNestedInput
    fines?: FineUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateWithoutItemInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    patronId?: IntFieldUpdateOperationsInput | number
    processedById?: NullableIntFieldUpdateOperationsInput | number | null
    fines?: FineUncheckedUpdateManyWithoutTransactionNestedInput
  }

  export type TransactionUncheckedUpdateManyWithoutItemInput = {
    transactionId?: IntFieldUpdateOperationsInput | number
    borrowedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    returnedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    isReturned?: BoolFieldUpdateOperationsInput | boolean
    finePaid?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    patronId?: IntFieldUpdateOperationsInput | number
    processedById?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ReservationUpdateWithoutItemInput = {
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patron?: PatronUpdateOneRequiredWithoutReservationsNestedInput
  }

  export type ReservationUncheckedUpdateWithoutItemInput = {
    reservationId?: IntFieldUpdateOperationsInput | number
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type ReservationUncheckedUpdateManyWithoutItemInput = {
    reservationId?: IntFieldUpdateOperationsInput | number
    reservedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type FineCreateManyTransactionInput = {
    fineId?: number
    amount: number
    reason: string
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    patronId: number
  }

  export type FineUpdateWithoutTransactionInput = {
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patron?: PatronUpdateOneRequiredWithoutFinesNestedInput
  }

  export type FineUncheckedUpdateWithoutTransactionInput = {
    fineId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronId?: IntFieldUpdateOperationsInput | number
  }

  export type FineUncheckedUpdateManyWithoutTransactionInput = {
    fineId?: IntFieldUpdateOperationsInput | number
    amount?: FloatFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    patronId?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}