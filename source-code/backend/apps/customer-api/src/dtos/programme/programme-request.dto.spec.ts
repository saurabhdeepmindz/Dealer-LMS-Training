/**
 * @file    programme-request.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeRequestDto names and checks the one input of API-PRG-01, the If-None-Match header (a tag or a list of tags, plain characters only); the route has no query and no body, so any other field is refused before any work starts.
 */
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { ProgrammeRequestDto } from './programme-request.dto.js';

const query = new StrictValidationPipe(ProgrammeRequestDto.schemas);
const header = new StrictValidationPipe(ProgrammeRequestDto.headerSchemas);
const fields = (pipe: StrictValidationPipe, v: unknown): string[] => {
  try {
    pipe.transform(v, { type: 'query' });
    return [];
  } catch (e) {
    expect(e).toBeInstanceOf(ValidationFailedException);
    return (e as ValidationFailedException).fields.map((f) => f.field);
  }
};

describe('ProgrammeRequestDto', () => {
  it('the route takes no query: an empty query passes and any field is refused by name', () => {
    expect(fields(query, {})).toEqual([]);
    expect(fields(query, { limit: '500' })).toEqual(['limit']);
    expect(fields(query, { sort: 'name', tenantId: 't2' }).sort()).toEqual(['sort', 'tenantId']);
  });

  it('the If-None-Match header accepts a tag, a weak tag and a list of tags', () => {
    expect(fields(header, { ifNoneMatch: '"0123456789abcdef0123456789abcdef"' })).toEqual([]);
    expect(fields(header, { ifNoneMatch: 'W/"abc", "def"' })).toEqual([]);
    expect(fields(header, {})).toEqual([]);
  });

  it('refuses a header value with markup, line breaks or an oversize text, naming the field', () => {
    expect(fields(header, { ifNoneMatch: '"a"<script>' })).toEqual(['ifNoneMatch']);
    expect(fields(header, { ifNoneMatch: '"a"\r\nSet-Cookie: x' })).toEqual(['ifNoneMatch']);
    expect(fields(header, { ifNoneMatch: '"' + 'a'.repeat(400) + '"' })).toEqual(['ifNoneMatch']);
  });

  it('fromHeaders reads the header in any case, gives a clean value or none, and ignores every other header', () => {
    expect(ProgrammeRequestDto.fromHeaders({ 'if-none-match': '"abc"', cookie: 'x=1' })).toEqual({ ifNoneMatch: '"abc"' });
    expect(ProgrammeRequestDto.fromHeaders({ 'If-None-Match': '"abc"' })).toEqual({ ifNoneMatch: '"abc"' });
    expect(ProgrammeRequestDto.fromHeaders({})).toEqual({});
    expect(() => ProgrammeRequestDto.fromHeaders({ 'if-none-match': '<script>' })).toThrow(ValidationFailedException);
  });

  it('fromHeaders takes the first value when a header comes as a list, and refuses a value that is not text', () => {
    expect(ProgrammeRequestDto.fromHeaders({ 'if-none-match': ['"a"', '"b"'] })).toEqual({ ifNoneMatch: '"a"' });
    expect(() => ProgrammeRequestDto.fromHeaders({ 'if-none-match': 5 as never })).toThrow(ValidationFailedException);
  });
});
