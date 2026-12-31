import { Router } from 'express';
import {
  getAllRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
} from '../controllers/roomController.js';

const router = Router();

/**
 * @swagger
 * /rooms:
 *   get:
 *     summary: Get all rooms
 *     tags: [Rooms]
 *     responses:
 *       200:
 *         description: List of all rooms
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: The room ID
 *                   roomNumber:
 *                     type: number
 *                     description: The room number
 *                   roomType:
 *                     type: string
 *                     description: The room type
 *                   price:
 *                     type: number
 *                     description: The room price
 *                   isBooked:
 *                     type: boolean
 *                     description: The room booking status
 *                   hotel:
 *                     type: string
 *                     description: The hotel ID
 *                   user:
 *                     type: string
 *                     description: The user ID
 */
router.get('/', getAllRooms);

/**
 * @swagger
 * /rooms/{id}:
 *   get:
 *     summary: Get a room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The room ID
 *     responses:
 *       200:
 *         description: The room
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   description: The room ID
 *                 roomNumber:
 *                   type: number
 *                   description: The room number
 *                 roomType:
 *                   type: string
 *                   description: The room type
 *                 price:
 *                   type: number
 *                   description: The room price
 *                 isBooked:
 *                   type: boolean
 *                   description: The room booking status
 *                 hotel:
 *                   type: string
 *                   description: The hotel ID
 *                 user:
 *                   type: string
 *                   description: The user ID
 *       404:
 *         description: Room not found
 */
router.get('/:id', getRoomById);

/**
 * @swagger
 * /rooms:
 *   post:
 *     summary: Create a new room
 *     tags: [Rooms]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomNumber:
 *                 type: number
 *                 description: The room number
 *               roomType:
 *                 type: string
 *                 description: The room type
 *               price:
 *                 type: number
 *                 description: The room price
 *               isBooked:
 *                 type: boolean
 *                 description: The room booking status
 *               hotel:
 *                 type: string
 *                 description: The hotel ID
 *     responses:
 *       201:
 *         description: The created room
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   description: The room ID
 *                 roomNumber:
 *                   type: number
 *                   description: The room number
 *                 roomType:
 *                   type: string
 *                   description: The room type
 *                 price:
 *                   type: number
 *                   description: The room price
 *                 isBooked:
 *                   type: boolean
 *                   description: The room booking status
 *                 hotel:
 *                   type: string
 *                   description: The hotel ID
 *       500:
 *         description: Error creating room
 */
router.post('/', createRoom);

/**
 * @swagger
 * /rooms/{id}:
 *   put:
 *     summary: Update a room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The room ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomNumber:
 *                 type: number
 *                 description: The room number
 *               roomType:
 *                 type: string
 *                 description: The room type
 *               price:
 *                 type: number
 *                 description: The room price
 *               isBooked:
 *                 type: boolean
 *                 description: The room booking status
 *               hotel:
 *                 type: string
 *                 description: The hotel ID
 *               user:
 *                 type: string
 *                 description: The user ID
 *     responses:
 *       200:
 *         description: The updated room
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   description: The room ID
 *                 roomNumber:
 *                   type: number
 *                   description: The room number
 *                 roomType:
 *                   type: string
 *                   description: The room type
 *                 price:
 *                   type: number
 *                   description: The room price
 *                 isBooked:
 *                   type: boolean
 *                   description: The room booking status
 *                 hotel:
 *                   type: string
 *                   description: The hotel ID
 *                 user:
 *                   type: string
 *                   description: The user ID
 *       404:
 *         description: Room not found
 *       500:
 *         description: Error updating room
 */
router.put('/:id', updateRoom);

/**
 * @swagger
 * /rooms/{id}:
 *   delete:
 *     summary: Delete a room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The room ID
 *     responses:
 *       200:
 *         description: Room deleted successfully
 *       404:
 *         description: Room not found
 *       500:
 *         description: Error deleting room
 */
router.delete('/:id', deleteRoom);

export default router;

