# DriveXpert Academy — Group 22 update

Original project preserved; new features added:
- `/queue`: lesson queue UI with add, view, edit, cancel, process next. Backend `/lesson/queue` uses persistent Lesson rows ordered by ascending auto-generated ID (FIFO), statuses PENDING/PROCESSED/CANCELLED.
- `/instructor`: new Bubble Sort controls backed by `GET /instructor/sorted?order=asc|desc`, using numeric years from existing experience strings.
- `/team`: six group members and module responsibilities.
- `/`: quick links to queue and team.

## Run
Open `pom.xml` in IntelliJ, configure database in `src/main/resources/application.properties`, and run `DrivingSchoolApplication.java` or `mvn spring-boot:run`. Then open `http://localhost:8080/`. Database configuration and original module behavior are inherited from the supplied project.

## Notes
The queue uses database-backed Lesson entities, not an in-memory Queue; FIFO order survives restarts. `processNext` is synchronized within one application instance; multi-server deployments would require database locking. Existing pages and assets are retained. Test with a configured database before submission.
