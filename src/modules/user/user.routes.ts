"use strict";
import userController from "./user.controller";
import { Router } from "express";
import { authentication } from "../../middlewares/authentication";
import { createUserValidator } from "./validators/createUser.validator";
import { validateReqBody } from "../../middlewares/validateReqBody";
import { loginValidator } from "./validators/login.validator";
import { updateUserValidator } from "./validators/updateUser.validator";
import { changePasswordValidator } from "./validators/changePassword.validator";
const router = Router();

const routerPath = "users";

router.post(
  `/${routerPath}/login`,
  validateReqBody(loginValidator),
  userController.login,
);
router.post(
  `/${routerPath}/register`,
  validateReqBody(createUserValidator),
  userController.register,
);
router.get(`/${routerPath}/`, authentication, userController.getUsers);
router.get(`/${routerPath}/:id`, authentication, userController.getUserById);
router.post(
  `/${routerPath}/`,
  authentication,
  validateReqBody(createUserValidator),
  userController.createUser,
);
router.put(
  `/${routerPath}/:id`,
  authentication,
  validateReqBody(updateUserValidator),
  userController.updateUser,
);
router.patch(
  `/${routerPath}/:id/password`,
  authentication,
  validateReqBody(changePasswordValidator),
  userController.updatePassword,
);
router.delete(`/${routerPath}/:id`, authentication, userController.deleteUser);

export { router as userRoutes };

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: ID unik pengguna (ULID)
 *           example: "01HXYZ123456789ABCDEFGHIJK"
 *         username:
 *           type: string
 *           description: Username pengguna (unik)
 *           example: "andi_123"
 *         name:
 *           type: string
 *           nullable: true
 *           description: Nama lengkap pengguna
 *           example: "Andi Prasetyo"
 *         phone:
 *           type: string
 *           nullable: true
 *           description: Nomor telepon pengguna (unik)
 *           example: "+6281234567890"
 *         email:
 *           type: string
 *           nullable: true
 *           description: Alamat email pengguna (unik)
 *           example: "andi@gmail.com"
 *         avatar:
 *           type: string
 *           nullable: true
 *           description: URL avatar pengguna
 *           example: "https://example.com/avatar.jpg"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Waktu pembuatan akun
 *           example: "2025-01-15T10:30:00.000Z"
 *         createdBy:
 *           type: string
 *           nullable: true
 *           description: ID pengguna yang membuat akun ini
 *           example: "01HXYZ123456789ABCDEFGHIJK"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Waktu terakhir update data
 *           example: "2025-01-15T15:45:00.000Z"
 *         updatedBy:
 *           type: string
 *           nullable: true
 *           description: ID pengguna yang terakhir mengupdate data
 *           example: "01HXYZ123456789ABCDEFGHIJK"
 *         deletedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Waktu penghapusan data (soft delete)
 *         deletedBy:
 *           type: string
 *           nullable: true
 *           description: ID pengguna yang menghapus data
 *
 *     PaginationMeta:
 *       type: object
 *       properties:
 *         page:
 *           type: integer
 *           description: Halaman saat ini
 *           example: 1
 *         limit:
 *           type: integer
 *           description: Jumlah data per halaman
 *           example: 10
 *         pageCount:
 *           type: integer
 *           description: Total jumlah halaman
 *           example: 1
 *         total:
 *           type: integer
 *           description: Total jumlah data
 *           example: 1
 *
 *     SuccessResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           description: Status keberhasilan request
 *           example: true
 *         message:
 *           type: string
 *           description: Pesan respons
 *           example: "Operasi berhasil dilakukan"
 *         data:
 *           description: Data yang dikembalikan
 *         meta:
 *           $ref: "#/components/schemas/PaginationMeta"
 *
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           description: Status keberhasilan request
 *           example: false
 *         message:
 *           type: string
 *           description: Pesan error
 *           example: "Terjadi kesalahan pada server"
 *         errors:
 *           type: object
 *           properties:
 *             info:
 *               type: string
 *               description: Informasi singkat tentang error
 *               example: "Username, Password"
 *             details:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   field:
 *                     type: string
 *                     description: Nama field yang error
 *                     example: "Username"
 *                   message:
 *                     type: array
 *                     items:
 *                       type: string
 *                     description: Daftar pesan error untuk field tersebut
 *                     example: ["Username minimal 6 karakter"]
 *
 *     LoginRequest:
 *       type: object
 *       required:
 *         - username
 *         - password
 *       properties:
 *         username:
 *           type: string
 *           description: Username pengguna (minimal 6 karakter, hanya huruf, angka, titik, dan underscore)
 *           example: "andi_123"
 *         password:
 *           type: string
 *           description: Password pengguna (minimal 6 karakter)
 *           example: "rahasia123"
 *
 *     LoginResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: "Login berhasil!"
 *         data:
 *           type: object
 *           properties:
 *             token:
 *               type: string
 *               description: JWT token untuk autentikasi
 *               example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *
 *     RegisterRequest:
 *       type: object
 *       required:
 *         - username
 *         - password
 *       properties:
 *         username:
 *           type: string
 *           description: Username pengguna (minimal 6 karakter, hanya huruf, angka, titik, dan underscore)
 *           example: "andi_123"
 *         password:
 *           type: string
 *           description: Password pengguna (minimal 6 karakter)
 *           example: "rahasia123"
 *
 *     CreateUserRequest:
 *       type: object
 *       required:
 *         - username
 *         - password
 *       properties:
 *         username:
 *           type: string
 *           description: Username pengguna (minimal 6 karakter, hanya huruf, angka, titik, dan underscore)
 *           example: "budi_456"
 *         password:
 *           type: string
 *           description: Password pengguna (minimal 6 karakter)
 *           example: "passwordku"
 *
 *     UpdateUserRequest:
 *       type: object
 *       properties:
 *         username:
 *           type: string
 *           description: Username pengguna (opsional, minimal 6 karakter, hanya huruf, angka, titik, dan underscore)
 *           example: "andi_update"
 *         password:
 *           type: string
 *           description: Password pengguna (opsional, minimal 6 karakter)
 *           example: "passwordBaru123"
 *
 *     ChangePasswordRequest:
 *       type: object
 *       required:
 *         - oldPassword
 *         - newPassword
 *       properties:
 *         oldPassword:
 *           type: string
 *           description: Password lama (minimal 6 karakter)
 *           example: "rahasia123"
 *         newPassword:
 *           type: string
 *           description: Password baru (minimal 6 karakter, tidak boleh sama dengan password lama)
 *           example: "rahasiaBaru456"
 *
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *       description: "JWT token untuk autentikasi. Format: Bearer {token}"
 */

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Manajemen data pengguna sistem
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Registrasi akun pengguna baru
 *     tags: [Users]
 *     description: |
 *       Endpoint untuk registrasi pengguna baru ke dalam sistem.
 *
 *       **Header yang Diperlukan:**
 *       - `App-Request-Hash-Id`: Hash ID untuk mencegah duplicate request (idempotency) - **WAJIB**
 *
 *       **Aturan Username:**
 *       - Minimal 6 karakter
 *       - Hanya boleh berisi huruf (a-z, A-Z), angka (0-9), titik (.), dan underscore (_)
 *       - Harus diawali dengan huruf, angka, atau underscore (_)
 *       - Tidak boleh diawali dengan titik (.)
 *       - Tidak boleh diakhiri dengan titik (.) atau underscore (_)
 *
 *       **Aturan Password:**
 *       - Minimal 6 karakter
 *       - Wajib diisi
 *
 *       **Idempotency:**
 *       - Header `App-Request-Hash-Id` wajib dikirim untuk mencegah duplicate request
 *       - Jika request dengan hash ID yang sama, akan mengembalikan data yang sudah ada
 *
 *       **Catatan:** Username harus unik dalam sistem. Jika username sudah digunakan, registrasi akan gagal.
 *     parameters:
 *       - in: header
 *         name: App-Request-Hash-Id
 *         required: true
 *         description: Hash ID untuk mencegah duplicate request (idempotency) - Wajib, gunakan ULID
 *         schema:
 *           type: string
 *           example: "01HXYZ123456789ABCDEFGHIJK"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/RegisterRequest"
 *           examples:
 *             valid:
 *               summary: Data registrasi valid
 *               value:
 *                 username: "andi_123"
 *                 password: "rahasia123"
 *             invalid_username:
 *               summary: Username tidak valid
 *               value:
 *                 username: "a"
 *                 password: "rahasia123"
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/SuccessResponse"
 *             examples:
 *               success:
 *                 summary: Registrasi berhasil
 *                 value:
 *                   success: true
 *                   message: "Registrasi berhasil!"
 *                   data:
 *                     id: "01HXYZ123456789ABCDEFGHIJK"
 *                     username: "andi_123"
 *                     name: null
 *                     phone: null
 *                     email: null
 *                     avatar: null
 *       400:
 *         description: Data tidak valid atau tidak lengkap
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             examples:
 *               missing_fields:
 *                 summary: Field wajib tidak diisi
 *                 value:
 *                   success: false
 *                   message: "Username dan password wajib diisi."
 *               validation_error:
 *                 summary: Validasi gagal
 *                 value:
 *                   success: false
 *                   message: "Terdapat kesalahan pada data yang dikirim. Harap periksa kembali dan lengkapi"
 *                   errors:
 *                     info: "Username, Password"
 *                     details:
 *                       - field: "Username"
 *                         message: ["Username minimal 6 karakter"]
 *                       - field: "Password"
 *                         message: ["Password minimal 6 karakter"]
 *       401:
 *         description: Tidak terautentikasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Token tidak valid atau tidak ditemukan"
 *       409:
 *         description: Username sudah digunakan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Username sudah digunakan!"
 *       422:
 *         description: Data tidak valid (validasi gagal)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login pengguna
 *     tags: [Users]
 *     description: |
 *       Endpoint untuk autentikasi pengguna ke dalam sistem.
 *
 *       **Proses Login:**
 *       1. Sistem akan memverifikasi username dan password
 *       2. Jika valid, sistem akan mengembalikan JWT token
 *       3. Token ini digunakan untuk mengakses endpoint yang memerlukan autentikasi
 *
 *       **Aturan Username:**
 *       - Minimal 6 karakter
 *       - Hanya boleh berisi huruf, angka, titik, dan underscore
 *       - Harus diawali dengan huruf, angka, atau underscore
 *       - Tidak boleh diawali dengan titik
 *       - Tidak boleh diakhiri dengan titik atau underscore
 *
 *       **Aturan Password:**
 *       - Minimal 6 karakter
 *       - Wajib diisi
 *
 *       **Keamanan:** Untuk alasan keamanan, pesan error tidak membedakan antara username salah atau password salah.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/LoginRequest"
 *           examples:
 *             valid:
 *               summary: Kredensial valid
 *               value:
 *                 username: "andi_123"
 *                 password: "rahasia123"
 *             invalid:
 *               summary: Kredensial tidak valid
 *               value:
 *                 username: "user_salah"
 *                 password: "password_salah"
 *     responses:
 *       200:
 *         description: Login berhasil
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/LoginResponse"
 *             example:
 *               success: true
 *               message: "Login berhasil!"
 *               data:
 *                 token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjAxSFhZWjEyMzQ1Njc4OUFCQ0RFRkdISUpLIiwidXNlcm5hbWUiOiJhbmRpXzEyMyIsImlhdCI6MTcwNTMwMDAwMCwiZXhwIjoxNzA1Mzg2NDAwfQ.example_signature"
 *       400:
 *         description: Data tidak valid atau tidak lengkap
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Username dan password wajib diisi."
 *       401:
 *         description: Kredensial tidak valid
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Username atau password salah."
 *       422:
 *         description: Data tidak valid (validasi gagal)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Mendapatkan daftar pengguna dengan pagination dan filter
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       Endpoint untuk mengambil daftar pengguna dengan fitur pagination dan filtering.
 *
 *       **Fitur Pagination:**
 *       - `page`: Halaman yang ingin ditampilkan (default: 1)
 *       - `limit`: Jumlah data per halaman (default: 10, maksimal: 100)
 *
 *       **Fitur Sorting:**
 *       - `sortField`: Field untuk pengurutan (default: "id")
 *       - `sortOrder`: Urutan ascending/descending (default: "desc")
 *
 *       **Fitur Filtering:**
 *       - `username`: Filter berdasarkan username (contains, case insensitive)
 *       - `name`: Filter berdasarkan nama (contains, case insensitive)
 *       - `phone`: Filter berdasarkan nomor telepon (contains, case insensitive)
 *       - `email`: Filter berdasarkan email (contains, case insensitive)
 *
 *       **Contoh Query:**
 *       - `/users?page=1&limit=20` - Halaman 1, 20 data per halaman
 *       - `/users?username=andi&email=gmail` - Filter username mengandung "andi" dan email mengandung "gmail"
 *       - `/users?sortField=createdAt&sortOrder=asc` - Urutkan berdasarkan waktu pembuatan (terlama dulu)
 *
 *       **Catatan:** Endpoint ini memerlukan autentikasi JWT token.
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Nomor halaman yang ingin ditampilkan
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Jumlah data per halaman (maksimal 100)
 *         example: 20
 *       - in: query
 *         name: sortField
 *         schema:
 *           type: string
 *           enum: [id, username, name, phone, email, createdAt, updatedAt]
 *           default: id
 *         description: Field untuk pengurutan data
 *         example: createdAt
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Urutan ascending atau descending
 *         example: desc
 *       - in: query
 *         name: username
 *         schema:
 *           type: string
 *         description: Filter berdasarkan username (contains, case insensitive)
 *         example: andi
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter berdasarkan nama (contains, case insensitive)
 *         example: Andi
 *       - in: query
 *         name: phone
 *         schema:
 *           type: string
 *         description: Filter berdasarkan nomor telepon (contains, case insensitive)
 *         example: 0812
 *       - in: query
 *         name: email
 *         schema:
 *           type: string
 *         description: Filter berdasarkan email (contains, case insensitive)
 *         example: gmail
 *     responses:
 *       200:
 *         description: Daftar pengguna berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/SuccessResponse"
 *             examples:
 *               success:
 *                 summary: Daftar pengguna berhasil diambil
 *                 value:
 *                   success: true
 *                   message: "Seluruh data pengguna berhasil diambil!"
 *                   data:
 *                     - id: "01HXYZ123456789ABCDEFGHIJK"
 *                       username: "andi_123"
 *                       name: "Andi Prasetyo"
 *                       phone: "+6281234567890"
 *                       email: "andi@gmail.com"
 *                       avatar: null
 *                     - id: "01HXYZ123456789ABCDEFGHIJL"
 *                       username: "budi_456"
 *                       name: "Budi Santoso"
 *                       phone: "+6289876543210"
 *                       email: "budi@gmail.com"
 *                       avatar: null
 *                   meta:
 *                     pagination:
 *                       page: 1
 *                       limit: 10
 *                       pageCount: 1
 *                       total: 2
 *       401:
 *         description: Tidak terautentikasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Token tidak valid atau tidak ditemukan"
 *       403:
 *         description: Tidak memiliki akses
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Anda tidak memiliki akses ke resource ini"
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Mendapatkan detail pengguna berdasarkan ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       Endpoint untuk mengambil detail lengkap pengguna berdasarkan ID.
 *
 *       **Informasi yang Dikembalikan:**
 *       - Semua data pengguna kecuali password
 *
 *       **Catatan:** Endpoint ini memerlukan autentikasi JWT token.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID unik pengguna (ULID format)
 *         schema:
 *           type: string
 *           pattern: "^[0-9A-Z]{26}$"
 *         example: "01HXYZ123456789ABCDEFGHIJK"
 *     responses:
 *       200:
 *         description: Detail pengguna berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/SuccessResponse"
 *             example:
 *               success: true
 *               message: "Data pengguna ditemukan!"
 *               data:
 *                 id: "01HXYZ123456789ABCDEFGHIJK"
 *                 username: "andi_123"
 *                 name: "Andi Prasetyo"
 *                 phone: "+6281234567890"
 *                 email: "andi@gmail.com"
 *                 avatar: null
 *       401:
 *         description: Tidak terautentikasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Token tidak valid atau tidak ditemukan"
 *       404:
 *         description: Pengguna tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Data pengguna tidak ditemukan!"
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Membuat pengguna baru (memerlukan autentikasi)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       Endpoint untuk membuat pengguna baru oleh admin atau user yang sudah terautentikasi.
 *
 *       **Perbedaan dengan Register:**
 *       - Endpoint ini memerlukan autentikasi JWT token
 *       - Biasanya digunakan oleh admin untuk membuat user baru
 *       - Mendukung idempotency dengan header `App-Request-Hash-Id`
 *
 *       **Aturan Username:**
 *       - Minimal 6 karakter
 *       - Hanya boleh berisi huruf, angka, titik, dan underscore
 *       - Harus diawali dengan huruf, angka, atau underscore
 *       - Tidak boleh diawali dengan titik
 *       - Tidak boleh diakhiri dengan titik atau underscore
 *
 *       **Aturan Password:**
 *       - Minimal 6 karakter
 *       - Wajib diisi
 *
 *       **Idempotency:**
 *       - Gunakan header `App-Request-Hash-Id` untuk mencegah duplicate request
 *       - Jika request dengan hash ID yang sama, akan mengembalikan data yang sudah ada
 *
 *       **Audit Trail:**
 *       - Field `createdBy` akan otomatis terisi dengan ID user yang membuat
 *     parameters:
 *       - in: header
 *         name: App-Request-Hash-Id
 *         required: true
 *         description: Hash ID untuk mencegah duplicate request (idempotency) - Wajib, gunakan ULID
 *         schema:
 *           type: string
 *           example: "01HXYZ123456789ABCDEFGHIJK"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateUserRequest"
 *           examples:
 *             valid:
 *               summary: Data user valid
 *               value:
 *                 username: "budi_456"
 *                 password: "passwordku"
 *     responses:
 *       201:
 *         description: Pengguna baru berhasil dibuat
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/SuccessResponse"
 *             example:
 *               success: true
 *               message: "Data pengguna baru berhasil dibuat!"
 *               data:
 *                 id: "01HXYZ123456789ABCDEFGHIJL"
 *                 username: "budi_456"
 *                 name: null
 *                 phone: null
 *                 email: null
 *                 avatar: null
 *       400:
 *         description: Data tidak valid atau tidak lengkap
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Username dan password wajib diisi."
 *       401:
 *         description: Tidak terautentikasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Token tidak valid atau tidak ditemukan"
 *       409:
 *         description: Username sudah digunakan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Username sudah digunakan!"
 *       422:
 *         description: Data tidak valid (validasi gagal)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Mengupdate data pengguna
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       Endpoint untuk mengupdate data pengguna berdasarkan ID.
 *
 *       **Field yang Dapat Diupdate:**
 *       - `username`: Username pengguna (opsional)
 *       - `password`: Password pengguna (opsional)
 *
 *       **Aturan Username:**
 *       - Minimal 6 karakter
 *       - Hanya boleh berisi huruf, angka, titik, dan underscore
 *       - Harus diawali dengan huruf, angka, atau underscore
 *       - Tidak boleh diawali dengan titik
 *       - Tidak boleh diakhiri dengan titik atau underscore
 *       - Harus unik dalam sistem
 *
 *       **Aturan Password:**
 *       - Minimal 6 karakter
 *
 *       **Audit Trail:**
 *       - Field `updatedBy` akan otomatis terisi dengan ID user yang mengupdate
 *       - Field `updatedAt` akan otomatis terisi dengan waktu update
 *
 *       **Catatan:** Semua field bersifat opsional. Hanya field yang dikirim yang akan diupdate.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID unik pengguna yang akan diupdate (ULID format)
 *         schema:
 *           type: string
 *           pattern: "^[0-9A-Z]{26}$"
 *         example: "01HXYZ123456789ABCDEFGHIJK"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UpdateUserRequest"
 *           examples:
 *             update_username:
 *               summary: Update username saja
 *               value:
 *                 username: "andi_update"
 *             update_password:
 *               summary: Update password saja
 *               value:
 *                 password: "passwordBaru123"
 *             update_both:
 *               summary: Update username dan password
 *               value:
 *                 username: "andi_update"
 *                 password: "passwordBaru123"
 *     responses:
 *       200:
 *         description: Data pengguna berhasil diupdate
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/SuccessResponse"
 *             example:
 *               success: true
 *               message: "Data pengguna berhasil diperbarui!"
 *               data:
 *                 id: "01HXYZ123456789ABCDEFGHIJK"
 *                 username: "andi_update"
 *                 name: null
 *                 phone: null
 *                 email: null
 *                 avatar: null
 *       400:
 *         description: Data tidak valid atau tidak lengkap
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Username dan password wajib diisi."
 *       401:
 *         description: Tidak terautentikasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Token tidak valid atau tidak ditemukan"
 *       404:
 *         description: Pengguna tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Data user tidak ditemukan!"
 *       409:
 *         description: Username sudah digunakan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Username sudah digunakan, silahkan pilih username lain!"
 *       422:
 *         description: Data tidak valid (validasi gagal)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */

/**
 * @swagger
 * /users/{id}/password:
 *   patch:
 *     summary: Mengganti password pengguna
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       Endpoint untuk mengganti password pengguna berdasarkan ID.
 *
 *       **Proses Ganti Password:**
 *       1. Sistem akan memverifikasi password lama
 *       2. Jika password lama benar, password baru akan dienkripsi dan disimpan
 *       3. Password baru tidak boleh sama dengan password lama
 *
 *       **Aturan Password:**
 *       - Password lama dan baru minimal 6 karakter
 *       - Password baru tidak boleh sama dengan password lama
 *       - Password lama harus sesuai dengan password yang tersimpan di database
 *
 *       **Keamanan:**
 *       - Password akan dienkripsi menggunakan bcrypt sebelum disimpan
 *       - Audit trail akan mencatat siapa yang mengubah password
 *
 *       **Audit Trail:**
 *       - Field `updatedBy` akan otomatis terisi dengan ID user yang mengubah password
 *       - Field `updatedAt` akan otomatis terisi dengan waktu perubahan
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID unik pengguna yang passwordnya akan diganti (ULID format)
 *         schema:
 *           type: string
 *           pattern: "^[0-9A-Z]{26}$"
 *         example: "01HXYZ123456789ABCDEFGHIJK"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/ChangePasswordRequest"
 *           examples:
 *             valid:
 *               summary: Ganti password valid
 *               value:
 *                 oldPassword: "rahasia123"
 *                 newPassword: "rahasiaBaru456"
 *             same_password:
 *               summary: Password baru sama dengan password lama
 *               value:
 *                 oldPassword: "rahasia123"
 *                 newPassword: "rahasia123"
 *     responses:
 *       200:
 *         description: Password berhasil diganti
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/SuccessResponse"
 *             example:
 *               success: true
 *               message: "Password berhasil diperbarui!"
 *               data:
 *                 id: "01HXYZ123456789ABCDEFGHIJK"
 *                 username: "andi_123"
 *                 name: null
 *                 phone: null
 *                 email: null
 *                 avatar: null
 *       400:
 *         description: Password lama salah atau password baru tidak valid
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             examples:
 *               wrong_old_password:
 *                 summary: Password lama salah
 *                 value:
 *                   success: false
 *                   message: "Username atau password salah."
 *               same_password:
 *                 summary: Password baru sama dengan password lama
 *                 value:
 *                   success: false
 *                   message: "Password baru tidak boleh sama dengan password lama!"
 *       401:
 *         description: Tidak terautentikasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Token tidak valid atau tidak ditemukan"
 *       404:
 *         description: Pengguna tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Data user tidak ditemukan!"
 *       422:
 *         description: Data tidak valid (validasi gagal)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Menghapus pengguna (soft delete)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     description: |
 *       Endpoint untuk menghapus pengguna dari sistem menggunakan soft delete.
 *
 *       **Proses Soft Delete:**
 *       1. Data pengguna tidak benar-benar dihapus dari database
 *       2. Field `deletedAt` akan diisi dengan waktu penghapusan
 *       3. Field `deletedBy` akan diisi dengan ID user yang menghapus
 *       4. Data yang sudah di-soft delete tidak akan muncul di query normal
 *
 *       **Efek Penghapusan:**
 *       - Pengguna tidak bisa login lagi
 *       - Data tidak akan muncul di daftar pengguna
 *       - Data masih tersimpan di database untuk audit trail
 *
 *       **Audit Trail:**
 *       - Field `deletedBy` akan otomatis terisi dengan ID user yang menghapus
 *       - Field `deletedAt` akan otomatis terisi dengan waktu penghapusan
 *
 *       **Catatan:** Endpoint ini memerlukan autentikasi JWT token.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID unik pengguna yang akan dihapus (ULID format)
 *         schema:
 *           type: string
 *           pattern: "^[0-9A-Z]{26}$"
 *         example: "01HXYZ123456789ABCDEFGHIJK"
 *     responses:
 *       200:
 *         description: Pengguna berhasil dihapus
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/SuccessResponse"
 *             example:
 *               success: true
 *               message: "Data pengguna berhasil dihapus!"
 *               data: null
 *       401:
 *         description: Tidak terautentikasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Token tidak valid atau tidak ditemukan"
 *       404:
 *         description: Pengguna tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *             example:
 *               success: false
 *               message: "Data pengguna tidak ditemukan!"
 */
