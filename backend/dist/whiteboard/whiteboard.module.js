"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhiteboardModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const whiteboard_entity_1 = require("./whiteboard.entity");
const whiteboard_gateway_1 = require("./whiteboard.gateway");
const whiteboard_service_1 = require("./whiteboard.service");
let WhiteboardModule = class WhiteboardModule {
};
exports.WhiteboardModule = WhiteboardModule;
exports.WhiteboardModule = WhiteboardModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([whiteboard_entity_1.Whiteboard])],
        providers: [whiteboard_gateway_1.WhiteboardGateway, whiteboard_service_1.WhiteboardService],
    })
], WhiteboardModule);
//# sourceMappingURL=whiteboard.module.js.map