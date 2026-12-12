'use client'

import { forwardRef, useMemo, useRef, useState } from 'react'
import { FiPause, FiPlay, FiSquare } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { partStyles as styles } from './styles'
import { formatDuration, waveformFrom } from './utils'

const RATES = [1, 1.5, 2] as const

export interface BubbleAudioIcons {
  play?: React.ReactNode
  pause?: React.ReactNode
  stop?: React.ReactNode
}

export interface BubbleAudioProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string
  duration?: number
  waveform?: number[]
  icons?: BubbleAudioIcons
  showStop?: boolean
  stopLabel?: string
  label?: string
  playLabel?: string
  pauseLabel?: string
  seekLabel?: string
  rateLabel?: string
}

export const BubbleAudio = forwardRef<HTMLDivElement, BubbleAudioProps>(
  (
    {
      src,
      duration: durationProp,
      waveform,
      icons,
      showStop = false,
      stopLabel = 'Stop',
      label = 'Voice message',
      playLabel = 'Play',
      pauseLabel = 'Pause',
      seekLabel = 'Seek',
      rateLabel = 'Playback speed',
      className,
      ...props
    },
    ref
  ) => {
    const audioRef = useRef<HTMLAudioElement>(null)
    const [playing, setPlaying] = useState(false)
    const [current, setCurrent] = useState(0)
    const [loadedDuration, setLoadedDuration] = useState<number>()
    const [rateIndex, setRateIndex] = useState(0)
    const duration = durationProp ?? loadedDuration ?? 0
    const bars = useMemo(() => waveform ?? waveformFrom(src), [waveform, src])
    const ratio = duration > 0 ? Math.min(current / duration, 1) : 0
    const rate = RATES[rateIndex]

    const toggle = () => {
      const audio = audioRef.current
      if (!audio) return
      if (playing) {
        audio.pause()
        setPlaying(false)
      } else {
        void Promise.resolve(audio.play()).catch(() => setPlaying(false))
        setPlaying(true)
      }
    }

    const seek = (seconds: number) => {
      const next = Math.min(Math.max(seconds, 0), duration)
      if (audioRef.current) audioRef.current.currentTime = next
      setCurrent(next)
    }

    const onWaveClick = (event: React.MouseEvent<HTMLDivElement>) => {
      const box = event.currentTarget.getBoundingClientRect()
      if (box.width === 0) return
      seek(((event.clientX - box.left) / box.width) * duration)
    }

    const onWaveKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
      const steps: Record<string, number> = {
        ArrowRight: current + 5,
        ArrowUp: current + 5,
        ArrowLeft: current - 5,
        ArrowDown: current - 5,
        Home: 0,
        End: duration,
      }
      if (!(event.key in steps)) return
      event.preventDefault()
      seek(steps[event.key])
    }

    const stop = () => {
      audioRef.current?.pause()
      if (audioRef.current) audioRef.current.currentTime = 0
      setPlaying(false)
      setCurrent(0)
    }

    const cycleRate = () => {
      const next = (rateIndex + 1) % RATES.length
      setRateIndex(next)
      if (audioRef.current) audioRef.current.playbackRate = RATES[next]
    }

    return (
      <div
        ref={ref}
        role="group"
        aria-label={label}
        className={cn(styles.audio, className)}
        {...props}
      >
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onLoadedMetadata={event =>
            setLoadedDuration(event.currentTarget.duration)
          }
          onTimeUpdate={event => setCurrent(event.currentTarget.currentTime)}
          onEnded={() => {
            setPlaying(false)
            setCurrent(0)
          }}
        />
        <button
          type="button"
          aria-label={playing ? pauseLabel : playLabel}
          className={styles.play}
          onClick={toggle}
        >
          {playing
            ? (icons?.pause ?? <FiPause aria-hidden="true" />)
            : (icons?.play ?? <FiPlay aria-hidden="true" className="ms-0.5" />)}
        </button>
        {showStop && (playing || current > 0) && (
          <button
            type="button"
            aria-label={stopLabel}
            className={styles.stop}
            onClick={stop}
          >
            {icons?.stop ?? <FiSquare aria-hidden="true" />}
          </button>
        )}
        <div
          role="slider"
          tabIndex={0}
          aria-label={seekLabel}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(current)}
          aria-valuetext={`${formatDuration(current)} of ${formatDuration(duration)}`}
          data-testid="bubble-audio-wave"
          className={styles.wave}
          onClick={onWaveClick}
          onKeyDown={onWaveKey}
        >
          {bars.map((height, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={styles.bar({
                played: (index + 0.5) / bars.length <= ratio,
              })}
              style={{
                height: `${Math.round(Math.min(Math.max(height, 0.1), 1) * 100)}%`,
              }}
            />
          ))}
        </div>
        <div className={cn(styles.audioMeta, styles.secondary)}>
          <span className={styles.time}>
            {formatDuration(playing || current > 0 ? current : duration)}
          </span>
          <button
            type="button"
            aria-label={`${rateLabel}, ${rate}x`}
            className={styles.rate}
            onClick={cycleRate}
          >
            {rate}x
          </button>
        </div>
      </div>
    )
  }
)

BubbleAudio.displayName = 'BubbleAudio'
