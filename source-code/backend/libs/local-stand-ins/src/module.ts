/**
 * @file    module.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: the library has no providers of its own; an application takes a stand-in through localStandIn.
 */
import { Module } from '@nestjs/common';

@Module({})
export class LocalStandInsModule {}
