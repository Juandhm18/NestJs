import { Controller, Get } from '@nestjs/common';

@Controller('task')
export class TaskController {

    @Get('/tasks')
    getAllTasks(){
        return'Obteniendo todas las tareas'
    }

}
