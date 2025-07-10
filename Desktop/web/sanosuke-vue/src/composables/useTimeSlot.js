import { ref, computed } from 'vue'

export function useTimeSlot() {
  const currentTime = ref(new Date())

  // 現在時刻を更新
  const updateTime = () => {
    currentTime.value = new Date()
  }

  // 時間帯を判定
  const timeSlot = computed(() => {
    const hour = currentTime.value.getHours()
    
    if (hour >= 6 && hour < 11) return 'morning'
    if (hour >= 11 && hour < 17) return 'afternoon'
    if (hour >= 17 && hour < 20) return 'evening'
    return 'night'
  })

  // 時間帯の説明
  const timeSlotDescription = computed(() => {
    const descriptions = {
      morning: 'さのすけが朝ごはんを食べています',
      afternoon: 'さのすけがおもちゃで遊んでいます',
      evening: 'さのすけがくつろいでいます',
      night: 'さのすけが寝ています'
    }
    return descriptions[timeSlot.value]
  })

  // 時間帯別コンテンツ設定
  const timeSlotContent = computed(() => {
    const content = {
      morning: {
        videos: ['/images/room/sano_rumba.mp4'],
        games: ['handshake'],
        canInteract: true
      },
      afternoon: {
        videos: ['/images/room/sano_rumba.mp4'],
        games: ['handshake', 'toy'],
        canInteract: true
      },
      evening: {
        videos: ['/images/room/sano_rumba.mp4'],
        games: ['handshake'],
        canInteract: true
      },
      night: {
        videos: ['/images/room/sano_rumba.mp4'],
        games: [],
        canInteract: false
      }
    }
    return content[timeSlot.value]
  })

  return {
    currentTime,
    timeSlot,
    timeSlotDescription,
    timeSlotContent,
    updateTime
  }
} 