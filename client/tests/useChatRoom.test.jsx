import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useChatRoom } from '../src/hooks/useChatRoom.js';
import * as socketHook from '../src/hooks/useSocket.js';

describe('useChatRoom', () => {
  let mockSocket;
  let listeners;

  beforeEach(() => {
    listeners = {};
    mockSocket = {
      connected: true,
      on: vi.fn((event, handler) => {
        listeners[event] = handler;
      }),
      off: vi.fn((event) => {
        delete listeners[event];
      }),
      emit: vi.fn((event, payload, ack) => {
        if (event === 'room:join') {
          ack?.({
            ok: true,
            room: { id: payload.roomId, status: 'OPEN' },
            history: [{ id: 'm1', body: 'Hello from history', senderId: 'u1' }],
          });
        }
      }),
    };

    vi.spyOn(socketHook, 'useSocket').mockReturnValue(mockSocket);
  });

  it('FH1: joins room, sets history and appends live message', async () => {
    const { result } = renderHook(() => useChatRoom('room-123'));

    // Verify room:join was emitted and history set
    expect(mockSocket.emit).toHaveBeenCalledWith('room:join', { roomId: 'room-123' }, expect.any(Function));
    expect(result.current.room).toEqual({ id: 'room-123', status: 'OPEN' });
    expect(result.current.messages).toHaveLength(1);
    expect(result.current.messages[0].body).toBe('Hello from history');

    // Simulate new incoming live message
    act(() => {
      listeners['message:new']?.({ id: 'm2', body: 'New live message', senderId: 'u2' });
    });

    expect(result.current.messages).toHaveLength(2);
    expect(result.current.messages[1].id).toBe('m2');
  });

  it('FH2: duplicate message id is ignored', () => {
    const { result } = renderHook(() => useChatRoom('room-123'));
    expect(result.current.messages).toHaveLength(1);

    // Send a message with already existing id 'm1'
    act(() => {
      listeners['message:new']?.({ id: 'm1', body: 'Duplicate message', senderId: 'u1' });
    });

    // Length should remain 1
    expect(result.current.messages).toHaveLength(1);
  });

  it('FH3: connect event triggers re-join', () => {
    renderHook(() => useChatRoom('room-123'));
    const joinCallsBefore = mockSocket.emit.mock.calls.filter((c) => c[0] === 'room:join').length;

    // Simulate socket reconnect event
    act(() => {
      listeners['connect']?.();
    });

    const joinCallsAfter = mockSocket.emit.mock.calls.filter((c) => c[0] === 'room:join').length;
    expect(joinCallsAfter).toBe(joinCallsBefore + 1);
  });
});
