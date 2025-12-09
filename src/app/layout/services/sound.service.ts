import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class SoundService {
    sounds = {
        move: new Audio('/assets/sound/move.mp3'),
        capture: new Audio('/assets/sound/move-capture.mp3'),
        check: new Audio('/assets/sound/move-check.mp3'),
        castle: new Audio('/assets/sound/move-castle.mp3'),
        invalid: new Audio('/assets/sound/move-invalid.mp3'),
    };

    constructor() {
        // Set a default volume for all sounds
        Object.values(this.sounds).forEach((audio) => (audio.volume = 1));
    }

    /**
     * Plays a specified sound type. Muting potential play errors with catch.
     * @param type The type of sound to play: 'move', 'capture', 'invalid', 'check', or 'castle'.
     */
    public play(type: 'move' | 'capture' | 'invalid' | 'check' | 'castle'): void {
        const sound = this.sounds[type];
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch((e) => {
                console.error('Error playing sound:', e);
            });
        }
    }
}
