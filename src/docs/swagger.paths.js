/**
 * @swagger
 * tags:
 *   - name: Auth
 *   - name: Users
 *   - name: Cars
 *   - name: Motorcycles
 *   - name: ClothingBrands
 *
 * /health:
 *   get:
 *     summary: Verifica saude da API
 *     responses:
 *       200:
 *         description: API ativa
 *
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registra usuario; o primeiro usuario vira admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Register'
 *     responses:
 *       201:
 *         description: Usuario registrado
 *
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Autentica usuario e retorna JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: Login realizado
 *
 * /users:
 *   get:
 *     tags: [Users]
 *     summary: Lista usuarios
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *   post:
 *     tags: [Users]
 *     summary: Cria usuario
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserCreate'
 *     responses:
 *       201:
 *         description: Usuario criado
 *
 * /users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Busca usuario por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *   put:
 *     tags: [Users]
 *     summary: Atualiza usuario
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserCreate'
 *     responses:
 *       200:
 *         description: Usuario atualizado
 *   delete:
 *     tags: [Users]
 *     summary: Remove usuario
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Usuario removido
 */

/**
 * @swagger
 * /cars:
 *   get:
 *     tags: [Cars]
 *     summary: Lista carros
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de carros
 *   post:
 *     tags: [Cars]
 *     summary: Cria carro
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Car'
 *     responses:
 *       201:
 *         description: Carro criado
 * /cars/{id}:
 *   get:
 *     tags: [Cars]
 *     summary: Busca carro por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Carro encontrado
 *   put:
 *     tags: [Cars]
 *     summary: Atualiza carro
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Carro atualizado
 *   delete:
 *     tags: [Cars]
 *     summary: Remove carro
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Carro removido
 */

/**
 * @swagger
 * /motorcycles:
 *   get:
 *     tags: [Motorcycles]
 *     summary: Lista motos
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de motos
 *   post:
 *     tags: [Motorcycles]
 *     summary: Cria moto
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Motorcycle'
 *     responses:
 *       201:
 *         description: Moto criada
 * /motorcycles/{id}:
 *   get:
 *     tags: [Motorcycles]
 *     summary: Busca moto por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Moto encontrada
 *   put:
 *     tags: [Motorcycles]
 *     summary: Atualiza moto
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Moto atualizada
 *   delete:
 *     tags: [Motorcycles]
 *     summary: Remove moto
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Moto removida
 */

/**
 * @swagger
 * /clothing-brands:
 *   get:
 *     tags: [ClothingBrands]
 *     summary: Lista marcas de roupa
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de marcas
 *   post:
 *     tags: [ClothingBrands]
 *     summary: Cria marca de roupa
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClothingBrand'
 *     responses:
 *       201:
 *         description: Marca criada
 * /clothing-brands/{id}:
 *   get:
 *     tags: [ClothingBrands]
 *     summary: Busca marca por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Marca encontrada
 *   put:
 *     tags: [ClothingBrands]
 *     summary: Atualiza marca
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Marca atualizada
 *   delete:
 *     tags: [ClothingBrands]
 *     summary: Remove marca
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Marca removida
 */
