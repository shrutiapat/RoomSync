"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhiteboardGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const whiteboard_service_1 = require("./whiteboard.service");
let WhiteboardGateway = class WhiteboardGateway {
    constructor(whiteboardService) {
        this.whiteboardService = whiteboardService;
    }
    async handleJoinWhiteboard(data, client) {
        await client.join(`whiteboard-${data.sessionId}`);
        const whiteboard = await this.whiteboardService.getWhiteboard(data.sessionId);
        client.emit('whiteboardState', whiteboard?.content || {});
    }
    async handleWhiteboardUpdate(data, client) {
        await this.whiteboardService.updateWhiteboard(data.sessionId, data.content);
        client.to(`whiteboard-${data.sessionId}`).emit('whiteboardUpdate', data.content);
    }
};
exports.WhiteboardGateway = WhiteboardGateway;
__decorate([
    (0, websockets_1.SubscribeMessage)('joinWhiteboard'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], WhiteboardGateway.prototype, "handleJoinWhiteboard", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('whiteboardUpdate'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], WhiteboardGateway.prototype, "handleWhiteboardUpdate", null);
exports.WhiteboardGateway = WhiteboardGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: 'http://localhost:3000',
            credentials: true,
        },
    }),
    __metadata("design:paramtypes", [whiteboard_service_1.WhiteboardService])
], WhiteboardGateway);
//# sourceMappingURL=whiteboard.gateway.js.map