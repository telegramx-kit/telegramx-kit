import { Module } from '@nestjs/common';
import { UIManagerService } from '../ui-manager.service';

@Module({
  imports: [],
  providers: [UIManagerService],
  exports: [UIManagerService],
})
export class UIManagerModule {}
