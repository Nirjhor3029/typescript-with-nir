# Day 7: TypeScript for NestJS — Complete Type System 🏗️

> **NestJS এর জন্য TypeScript টাইপ সিস্টেম — সবচেয়ে গুরুত্বপূর্ণ দিন!**
> NestJS একটি TypeScript-ভিত্তিক Node.js framework। তাই TypeScript এর টাইপ সিস্টেম ভালোভাবে না বুঝলে NestJS এ কাজ করা কঠিন।

---

## 📋 টপিক ওভারভিউ

| # | টপিক | গুরুত্ব |
|---|------|---------|
| 1 | NestJS Type System Overview | ⭐⭐⭐⭐⭐ |
| 2 | DTO Pattern | ⭐⭐⭐⭐⭐ |
| 3 | Dependency Injection | ⭐⭐⭐⭐⭐ |
| 4 | Repository Pattern | ⭐⭐⭐⭐ |
| 5 | Exception Types | ⭐⭐⭐⭐ |
| 6 | Request/Response Types | ⭐⭐⭐⭐ |
| 7 | Middleware Types | ⭐⭐⭐ |
| 8 | Guards | ⭐⭐⭐ |
| 9 | Interceptors | ⭐⭐⭐ |

---

## 1️⃣ NestJS Type System Overview

NestJS এর টাইপ সিস্টেম মূলত TypeScript এর উপরে ভিত্তি করে তৈরি। NestJS এ টাইপ সংক্রান্ত কিছু গুরুত্বপূর্ণ concept:

### DTO (Data Transfer Object)

DTO হল একটি object যা এক layer থেকে অন্য layer এ data transfer করার জন্য ব্যবহৃত হয়।

```typescript
// DTO example
class CreateUserDto {
  name: string
  email: string
  password: string
}
```

### Class ব্যবহার (NestJS এ DTO এর জন্য class)

NestJS এ DTO তৈরির জন্য **class** ব্যবহার করা হয়, **interface** না। কারণ:

1. **Validation Decorator**: class-validator এর decorator (`@IsString()`, `@IsEmail()` etc.) শুধুমাত্র class এ কাজ করে
2. **Runtime সাপোর্ট**: Class runtime এ exists করে, কিন্তু interface compile-time এ disappear হয়ে যায়
3. **NestJS Pipe**: ValidationPipe class-based DTO গুলোকে automatically validate করতে পারে

```typescript
import { IsString, IsEmail, MinLength } from 'class-validator'

class CreateUserDto {
  @IsString()
  @IsEmail()
  email: string

  @IsString()
  @MinLength(8)
  password: string
}
```

### Decorators

NestJS এ decorators খুব গুরুত্বপূর্ণ। Decorator হল একটি special function যা class, method, property বা parameter এ metadata attach করে।

| Decorator | ব্যবহার |
|-----------|---------|
| `@Module()` | Module define করতে |
| `@Controller()` | Controller define করতে |
| `@Injectable()` | Service/Provider define করতে |
| `@Get()`, `@Post()` | HTTP method handler |
| `@Body()`, `@Param()` | Parameter decorator |
| `@UseGuards()` | Guard apply করতে |
| `@UseInterceptors()` | Interceptor apply করতে |

```typescript
@Module({
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}

@Controller('users')
export class UserController {
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.userService.create(dto)
  }
}

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private repo: Repository<User>
  ) {}
}
```

### Interfaces for Contracts

Interfaces মূলত **contract** নির্ধারণ করে — কোনো class বা object কি shape follow করবে।

```typescript
interface IUserService {
  findAll(): Promise<User[]>
  findById(id: number): Promise<User | null>
  create(dto: CreateUserDto): Promise<User>
}
```

### Enums for Constants

Enums ব্যবহার করা হয় constant values group করার জন্য।

```typescript
enum UserRole {
  Admin = "admin",
  Customer = "customer",
}
```

---

## 2️⃣ DTO Pattern 🔄

### DTO কী?

DTO মানে **Data Transfer Object**। এটি একটি object যা:
- এক layer থেকে অন্য layer এ data transfer করে
- সাধারণত request body এবং response body টাইপ করার জন্য ব্যবহৃত হয়
- Validation logic বহন করে

### কেন Class, Interface না?

| বৈশিষ্ট্য | Class | Interface |
|-----------|-------|-----------|
| Runtime এ exists | ✅ হ্যাঁ | ❌ না (compile-time disappears) |
| Decorator support | ✅ হ্যাঁ | ❌ না |
| Default value | ✅ দেওয়া যায় | ❌ দেওয়া যায় না |
| Inheritance | ✅ extends | ✅ extends |
| Validation (class-validator) | ✅ কাজ করে | ❌ কাজ করে না |

### Validation with class-validator

```typescript
import { IsString, IsEmail, IsOptional, MinLength, MaxLength } from 'class-validator'

class CreateUserDto {
  @IsString()
  @IsEmail()
  email: string

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  password: string

  @IsOptional()
  @IsString()
  phone?: string
}
```

### DTO Types

NestJS এ সাধারণত ৩ ধরনের DTO দেখা যায়:

1. **Create DTO**: নতুন resource তৈরির জন্য
2. **Update DTO**: Existing resource আপডেটের জন্য (Partial)
3. **Query DTO**: Filtering/pagination এর জন্য

```typescript
// Create DTO
class CreateProductDto {
  name: string
  price: number
  categoryId: number
}

// Update DTO (all optional)
class UpdateProductDto {
  name?: string
  price?: number
  categoryId?: number
}

// Query DTO
class ProductFilterDto {
  page?: number
  limit?: number
  categoryId?: number
  minPrice?: number
}
```

---

## 3️⃣ Dependency Injection 💉

### DI কী?

**Dependency Injection** একটি design pattern যেখানে একটি class এর dependencies বাইরে থেকে inject করা হয়, class নিজে সেগুলো create করে না।

### Without DI (Bad Practice)

```typescript
class UserService {
  private repo: UserRepository
  
  constructor() {
    // ❌ Tight coupling — নিজেই create করছে
    this.repo = new UserRepository()
  }
}
```

### With DI (Good Practice)

```typescript
class UserService {
  constructor(
    // ✅ Loose coupling — dependency বাইরে থেকে আসছে
    private readonly repo: UserRepository,
    private readonly mailer: MailService,
  ) {}
}
```

### How TypeScript Helps DI

TypeScript এর **type system** DI তে অনেক সাহায্য করে:

```typescript
@Injectable()
class UserService {
  // TypeScript compiler automatically checks types
  constructor(
    private readonly userRepo: UserRepository,
    private readonly productRepo: ProductRepository,
  ) {}
}
```

### @Injectable() Decorator

`@Injectable()` decorator NestJS কে বলে যে এই class টি DI container এ manage করা উচিত।

```typescript
@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}
}
```

### DI Container Flow

```
Request → Controller → Service → Repository → Database
                            ↓
                    DI Container manages all dependencies
```

---

## 4️⃣ Repository Pattern 🗄️

### Generic Repository (Day 5 থেকে Revisit)

Repository Pattern এ আমরা common CRUD operations generic interface এ define করি:

```typescript
interface IBaseRepository<T> {
  findAll(): Promise<T[]>
  findById(id: number): Promise<T | null>
  create(data: Partial<T>): Promise<T>
  update(id: number, data: Partial<T>): Promise<T | null>
  delete(id: number): Promise<boolean>
}
```

### Entity — Database Model

Entity হল database table এর representation:

```typescript
@Entity('users')
class UserEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column({ unique: true })
  email: string

  @CreateDateColumn()
  createdAt: Date
}
```

### Repository — Data Access Layer

Repository হল data access layer যা entity এর সাথে communicate করে:

```typescript
@Injectable()
class UserRepository implements IBaseRepository<UserEntity> {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repo: Repository<UserEntity>,
  ) {}

  async findAll(): Promise<UserEntity[]> {
    return this.repo.find()
  }

  async findById(id: number): Promise<UserEntity | null> {
    return this.repo.findOneBy({ id })
  }

  async create(data: Partial<UserEntity>): Promise<UserEntity> {
    const entity = this.repo.create(data)
    return this.repo.save(entity)
  }
}
```

### Architecture Flow

```
┌──────────┐     ┌──────────┐     ┌─────────────┐     ┌──────────┐
│ Controller │────▶│  Service  │────▶│  Repository  │────▶│ Database │
└──────────┘     └──────────┘     └─────────────┘     └──────────┘
     │                │                   │
     │           DTO → Entity         Entity → Query
     │           Entity → DTO         Data → Entity
```

---

## 5️⃣ Exception Types ❌

### NestJS Exception Hierarchy

```
Error
 └── AppException (Custom)
      ├── NotFoundException (404)
      ├── ValidationException (422)
      ├── UnauthorizedException (401)
      └── ForbiddenException (403)
```

### HttpException (NestJS built-in)

```typescript
import { HttpException, HttpStatus } from '@nestjs/common'

// Basic usage
throw new HttpException('Forbidden', HttpStatus.FORBIDDEN)

// Custom response
throw new HttpException({
  statusCode: HttpStatus.FORBIDDEN,
  message: 'Access denied',
  error: 'Forbidden',
}, HttpStatus.FORBIDDEN)
```

### NestJS Built-in Exceptions

| Exception | Status | ব্যবহার |
|-----------|--------|---------|
| `NotFoundException` | 404 | Resource পাওয়া যায়নি |
| `UnauthorizedException` | 401 | Authentication failed |
| `ForbiddenException` | 403 | Permission নেই |
| `BadRequestException` | 400 | Invalid request |
| `ConflictException` | 409 | Duplicate entry |
| `InternalServerErrorException` | 500 | Server error |

```typescript
throw new NotFoundException('User not found')
throw new UnauthorizedException('Invalid token')
throw new ForbiddenException('Admin access required')
```

### Custom Exception

```typescript
class AppException extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string,
  ) {
    super(message)
    this.name = 'AppException'
  }
}

class NotFoundException extends AppException {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found`, 404, 'NOT_FOUND')
    this.name = 'NotFoundException'
  }
}
```

### Exception Filter

```typescript
@Catch(AppException)
class AppExceptionFilter implements ExceptionFilter {
  catch(exception: AppException, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()
    
    response.status(exception.statusCode).json({
      statusCode: exception.statusCode,
      success: false,
      message: exception.message,
      timestamp: new Date().toISOString(),
    })
  }
}
```

---

## 6️⃣ Request/Response Types 📨

### Typing Request Body

```typescript
@Post()
create(@Body() dto: CreateUserDto): Promise<UserEntity> {
  return this.userService.create(dto)
}
```

### Typing Response

Controller এ return type উল্লেখ করা ভালো practice:

```typescript
@Get(':id')
async findOne(@Param('id') id: number): Promise<IApiResponse<UserEntity>> {
  const user = await this.userService.findById(id)
  if (!user) throw new NotFoundException('User')
  return ApiResponse.success(user, 'User found')
}
```

### API Response Wrapper

Consistent response structure এর জন্য একটি wrapper ব্যবহার করা হয়:

```typescript
interface IApiResponse<T> {
  statusCode: number
  success: boolean
  message: string
  data: T
  timestamp: string
}

// Success response
{
  "statusCode": 200,
  "success": true,
  "message": "User found",
  "data": { "id": 1, "name": "Rahim" },
  "timestamp": "2026-07-03T06:00:00.000Z"
}

// Error response
{
  "statusCode": 404,
  "success": false,
  "message": "User not found",
  "timestamp": "2026-07-03T06:00:00.000Z"
}
```

### Generic Response Helper

```typescript
class ApiResponse {
  static success<T>(data: T, message = 'Success'): IApiResponse<T> {
    return { statusCode: 200, success: true, message, data, timestamp: new Date().toISOString() }
  }

  static created<T>(data: T): IApiResponse<T> {
    return { statusCode: 201, success: true, message: 'Created', data, timestamp: new Date().toISOString() }
  }

  static paginated<T>(items: T[], total: number, page: number, limit: number) {
    const totalPages = Math.ceil(total / limit)
    return ApiResponse.success({
      items,
      pagination: { total, page, limit, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 }
    })
  }
}
```

---

## 7️⃣ Middleware Types 🛣️

Middleware হল function যা request-response cycle এর মধ্যে execute হয়।

### Typing Middleware

```typescript
import { Request, Response, NextFunction } from 'express'

// Basic middleware type
function logger(req: Request, res: Response, next: NextFunction): void {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
  next()
}

// NestJS middleware
@Injectable()
class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    console.log(`Request made to: ${req.url}`)
    next()
  }
}
```

### Authenticated Request Type

```typescript
interface RequestUser {
  id: number
  email: string
  role: UserRole
}

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: RequestUser
    }
  }
}
```

---

## 8️⃣ Guards 🛡️

Guards নির্ধারণ করে কোনো request handler execute হবে কিনা (authentication/authorization)।

```typescript
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { Observable } from 'rxjs'

@Injectable()
class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest()
    return this.validateRequest(request)
  }

  private validateRequest(request: any): boolean {
    // Check JWT token, API key, etc.
    return true // or false
  }
}

// Role-based guard
@Injectable()
class RolesGuard implements CanActivate {
  constructor(private requiredRole: UserRole) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest()
    return request.user?.role === this.requiredRole
  }
}
```

### Guard Usage

```typescript
@Controller('users')
class UserController {
  @Get()
  @UseGuards(AuthGuard)
  findAll() {
    return this.userService.findAll()
  }

  @Delete(':id')
  @UseGuards(new RolesGuard(UserRole.Admin))
  remove(@Param('id') id: number) {
    return this.userService.delete(id)
  }
}
```

---

## 9️⃣ Interceptors 🔄

Interceptors request-response transformation এর জন্য ব্যবহৃত হয়।

```typescript
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

@Injectable()
class TransformInterceptor<T> implements NestInterceptor<T, IApiResponse<T>> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<IApiResponse<T>> {
    return next.handle().pipe(
      map(data => ({
        statusCode: context.switchToHttp().getResponse().statusCode,
        success: true,
        message: 'Success',
        data,
        timestamp: new Date().toISOString(),
      })),
    )
  }
}

// Logging interceptor
@Injectable()
class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now()
    return next.handle().pipe(
      tap(() => console.log(`Execution time: ${Date.now() - now}ms`)),
    )
  }
}
```

---

## ✍️ Practice Tasks

নিচের প্রতিটি type নিজে design করার চেষ্টা করুন:

### 1. User Type
```typescript
// User এর জন্য interface/type তৈরি করুন:
// - id, name, email, password, phone, role, address, isActive
```

### 2. Product Type
```typescript
// Product এর জন্য interface/type তৈরি করুন:
// - id, name, description, price, category, stock, images, ratings
```

### 3. Order Type
```typescript
// Order এর জন্য interface/type তৈরি করুন:
// - id, userId, items (array of products with quantity), totalAmount, status
```

### 4. Category Type
```typescript
// Category এর জন্য interface/type তৈরি করুন:
// - id, name, slug, description, parentId, children
```

### 5. Review Type
```typescript
// Review এর জন্য interface/type তৈরি করুন:
// - id, userId, productId, rating (1-5), comment, isApproved
```

### 6. Payment Type
```typescript
// Payment এর জন্য interface/type তৈরি করুন:
// - id, orderId, method, amount, status, transactionId
```

### 7. JWT Payload Type
```typescript
// JWT payload এর জন্য interface/type তৈরি করুন:
// - sub (userId), email, role, iat, exp
```

### 8. API Response Type
```typescript
// Generic API response এর জন্য type তৈরি করুন:
// - statusCode, success, message, data (generic), timestamp
```

### 9. Pagination Type
```typescript
// Pagination এর জন্য type তৈরি করুন:
// - page, limit, total, totalPages, hasNextPage, hasPrevPage
```

### 10. Error Response Type
```typescript
// Error response এর জন্য type তৈরি করুন:
// - statusCode, success (false), message, errors (array), stack
```

---

## ❓ Interview Questions (Bangla Answers)

### 1. DTO কী এবং NestJS এ class কেন ব্যবহার করা হয় interface না?

**উত্তর:** DTO (Data Transfer Object) হল একটি object যা এক layer থেকে অন্য layer এ data transfer করে। NestJS এ DTO এর জন্য **class** ব্যবহার করার কারণ:

1. **Runtime এ exists**: Class runtime এ টিকে থাকে, কিন্তু interface compile-time এ disappear হয়ে যায়। Decorator (যেমন `@IsString()`) runtime এ execute হয়, তাই class প্রয়োজন।
2. **Validation**: class-validator এর decorator শুধুমাত্র class এর property তে কাজ করে।
3. **NestJS Pipe**: ValidationPipe class-based DTO detect করে automatically validate করে।

**উদাহরণ:**
```typescript
// ✅ Class — works with decorators
class CreateUserDto {
  @IsEmail()
  email: string
}

// ❌ Interface — decorators work korena
interface ICreateUserDto {
  email: string
}
```

### 2. Dependency Injection কী?

**উত্তর:** Dependency Injection (DI) একটি design pattern যেখানে কোনো class এর dependencies বাইরে থেকে inject করা হয়, class নিজে সেগুলো create করে না। এর ফলে:

1. **Loose Coupling**: Class গুলো loosely coupled হয়
2. **Testability**: Mock dependencies inject করে সহজে test করা যায়
3. **Reusability**: Same dependency multiple class এ reuse করা যায়
4. **Maintainability**: এক জায়গা থেকে dependency manage করা যায়

NestJS এ DI container automatically সব dependency resolve করে:
```typescript
@Injectable()
class UserService {
  constructor(
    private readonly repo: UserRepository,  // DI automatically injects
  ) {}
}
```

### 3. Repository Pattern কী?

**উত্তর:** Repository Pattern একটি design pattern যা data access logic কে business logic থেকে আলাদা করে। এটি একটি abstraction layer প্রদান করে যার মাধ্যমে database এ CRUD operation করা হয়।

**Benefits:**
1. **Separation of Concerns**: Data access logic আলাদা থাকে
2. **Testability**: Mock repository ব্যবহার করে test সহজ হয়
3. **Consistency**: সব CRUD operation এক জায়গায় থাকে
4. **Flexibility**: Database পরিবর্তন করলে শুধু repository layer change করতে হয়

```typescript
interface IUserRepository {
  findAll(): Promise<User[]>
  findById(id: number): Promise<User | null>
  create(data: Partial<User>): Promise<User>
}
```

### 4. TypeScript কীভাবে NestJS এ সাহায্য করে?

**উত্তর:** TypeScript NestJS এ বিভিন্নভাবে সাহায্য করে:

1. **Type Safety**: Compile-time এ type errors ধরা যায়
2. **IntelliSense**: IDE তে autocomplete এবং documentation পাওয়া যায়
3. **Decorator Support**: TypeScript decorators NestJS এর core functionality
4. **Interface & Generics**: Complex type relationships define করা যায়
5. **Reflection Metadata**: `reflect-metadata` library এর মাধ্যমে runtime এ type information পাওয়া যায়
6. **Better DX**: Developer experience অনেক ভালো হয়

### 5. NestJS এ Decorators ব্যাখ্যা করুন।

**উত্তর:** Decorator একটি special function যা class, method, property বা parameter এ metadata attach করে। NestJS এ বিভিন্ন ধরনের decorator আছে:

1. **Class Decorators**: `@Module()`, `@Controller()`, `@Injectable()`
2. **Method Decorators**: `@Get()`, `@Post()`, `@Put()`, `@Delete()`
3. **Parameter Decorators**: `@Body()`, `@Param()`, `@Query()`, `@Req()`
4. **Property Decorators**: class-validator এর `@IsString()`, `@IsEmail()`

```typescript
@Controller('users')  // Class decorator
class UserController {
  @Post()             // Method decorator
  create(
    @Body() dto: CreateUserDto,  // Parameter decorator
  ) {
    return this.service.create(dto)
  }
}
```

---

## 🚀 Final Project: Complete E-commerce Type System

একটি সম্পূর্ণ E-commerce application এর জন্য **সমস্ত type** একসাথে create করুন।

### দেখুন src/final-project/ ফোল্ডারে:

| ফাইল | কী আছে |
|------|--------|
| `entities/index.ts` | সব Entity types |
| `dto/index.ts` | সব DTO types |
| `interfaces/index.ts` | সব Interface types |
| `enums/index.ts` | সব Enum and Constant |
| `api/index.ts` | API Response helpers |

### Usage Example

```typescript
// সংক্ষিপ্ত উদাহরণ: একটি প্রোডাক্ট তৈরি
const createDto: CreateProductDto = {
  name: "iPhone 15",
  description: "Latest Apple phone",
  price: 999,
  categoryId: 1,
  stock: 50,
}

// API response
const response = ApiResponse.created(createDto)
console.log(response)
// {
//   statusCode: 201,
//   success: true,
//   message: "Created successfully",
//   data: { name: "iPhone 15", ... },
//   timestamp: "2026-07-03T06:00:00.000Z"
// }

// Exception handling
try {
  throw new NotFoundException("Product")
} catch (error) {
  if (error instanceof AppException) {
    console.log(`${error.statusCode}: ${error.message}`)
    // Output: 404: Product not found
  }
}
```

---

## 🎯 Day 7 Checklist

- [ ] DTO pattern বুঝেছেন
- [ ] Class vs Interface বুঝেছেন
- [ ] Dependency Injection বুঝেছেন
- [ ] Repository Pattern বুঝেছেন
- [ ] Exception Types বুঝেছেন
- [ ] Request/Response Typing বুঝেছেন
- [ ] Middleware, Guards, Interceptors বুঝেছেন
- [ ] Practice tasks complete করেছেন
- [ ] Final project types দেখেছেন
- [ ] Interview questions পড়েছেন

---

## 📚 Next Steps

Day 7 শেষ করার পর:
1. NestJS official documentation পড়ুন
2. একটি ছোট NestJS project শুরু করুন
3. সব type নিজে implement করার চেষ্টা করুন
4. ValidationPipe এবং class-validator নিয়ে experiment করুন

**Happy Coding! 🚀**
