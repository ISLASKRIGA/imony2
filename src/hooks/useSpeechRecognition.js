import { useState, useCallback, useEffect, useRef } from 'react';

const useSpeechRecognition = (onResult, language = 'es-ES') => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState(null);
    const recognitionRef = useRef(null);

    // Use a ref for the callback to prevent effect re-execution when the callback function identity changes
    const onResultRef = useRef(onResult);

    useEffect(() => {
        onResultRef.current = onResult;
    }, [onResult]);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setError("Browser doesn't support speech recognition.");
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = language;
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            setIsListening(true);
            setError(null);
        };

        recognition.onresult = (event) => {
            const last = event.results.length - 1;
            const text = event.results[last][0].transcript;
            setTranscript(text);

            if (event.results[last].isFinal) {
                if (onResultRef.current) onResultRef.current(text);
            }
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error", event.error);

            // Ignore 'aborted' error as it often happens during cleanup or manual stop
            if (event.error === 'aborted') {
                setIsListening(false);
                return;
            }

            if (event.error === 'no-speech') {
                setError('No se escuchó nada. Intenta de nuevo.');
            } else if (event.error === 'network') {
                setError('Error de red. Verifica tu conexión.');
            } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                setError('PERMISO_DENEGADO'); // Flag specifically for UI
            } else {
                setError(`Error: ${event.error}`);
            }
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognitionRef.current = recognition;

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.abort();
            }
        };
    }, [language]); // Removed onResult from dependencies

    const startListening = useCallback(() => {
        if (recognitionRef.current && !isListening) {
            try {
                setTranscript('');
                setError(null);
                recognitionRef.current.start();
            } catch (e) {
                console.error("Start error:", e);
            }
        }
    }, [isListening]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
        }
    }, [isListening]);

    return { isListening, transcript, startListening, stopListening, error };
};

export default useSpeechRecognition;
