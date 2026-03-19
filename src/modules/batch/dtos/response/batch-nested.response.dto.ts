export interface BatchIncludeResponseDto {
  id: string;
  title: string;
}

export interface BatchFaqResponseDto {
  id: string;
  question: string;
  answer: string;
}

export interface BatchDetailResponseDto {
  id: string;
  label: string;
  value: string;
}

export interface BatchPhaseResponseDto {
  id: string,
  title: string,
  startDate: string,
  endDate: string
}

export interface BatchFeaturesResponseDto {
  id: string,
  title: string,
  description?: string,
  icon?: string,
  order?: string,
  isActive?: boolean
}


