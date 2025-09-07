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
exports.CodeGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const code_service_1 = require("./code.service");
let CodeGateway = class CodeGateway {
    constructor(codeService) {
        this.codeService = codeService;
    }
    async handleJoinCodeSession(data, client) {
        await client.join(`code-${data.sessionId}`);
        const session = await this.codeService.getCodeSession(data.sessionId);
        client.emit('codeSessionState', session);
    }
    async handleCodeChange(data, client) {
        await this.codeService.updateCodeSession(data.sessionId, data.content, data.userId, data.language);
        client.to(`code-${data.sessionId}`).emit('codeChange', {
            content: data.content,
            userId: data.userId,
        });
    }
    async handleCursorPosition(data, client) {
        client.to(`code-${data.sessionId}`).emit('cursorPosition', {
            userId: data.userId,
            position: data.position,
        });
    }
};
exports.CodeGateway = CodeGateway;
__decorate([
    (0, websockets_1.SubscribeMessage)('joinCodeSession'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], CodeGateway.prototype, "handleJoinCodeSession", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('codeChange'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], CodeGateway.prototype, "handleCodeChange", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('cursorPosition'),
    __param(0, (0, websockets_1.MessageBody)()),
    __param(1, (0, websockets_1.ConnectedSocket)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, socket_io_1.Socket]),
    __metadata("design:returntype", Promise)
], CodeGateway.prototype, "handleCursorPosition", null);
exports.CodeGateway = CodeGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: 'http://localhost:3000',
            credentials: true,
        },
    }),
    __metadata("design:paramtypes", [code_service_1.CodeService])
], CodeGateway);
//# sourceMappingURL=code.gateway.js.map