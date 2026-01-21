import { event } from '@/db/schema';
import { EventRepository } from '@/repository/event.repository';
import { BaseService } from './base/base.service';

export class EventService extends BaseService<typeof event> {
  constructor(repository: EventRepository) {
    super(repository, event);
  }
}
