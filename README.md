# Urbanflow

# Public Transport Route Finder
## 1. Project Overview

The **Public Transport Route Finder** is a web-based application designed to help users find suitable routes between two locations using a combination of metro and bus transport networks.

The system provides two route-finding algorithms:

- **Breadth-First Search (BFS):** Finds a route with the fewest stops.
- **Dijkstra's Algorithm:** Finds the route with the lowest calculated travel cost, considering journey time and line-change penalties.

The application displays the transport network visually and highlights the selected route to help users understand their journey.

## 2. Objectives

- To develop a user-friendly public transport route-finding application.
- To represent a transport network using a graph data structure.
- To implement BFS and Dijkstra's shortest-path algorithms.
- To calculate routes while considering transport line changes.
- To display the selected route and journey information visually.
- To compare the results of two different graph traversal algorithms.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the web application |
| CSS3 | Styling and responsive user interface |
| JavaScript | Application logic and route calculations |
| Graph Data Structure | Representation of transport stops and connections |
| Breadth-First Search | Finding routes with the fewest stops |
| Dijkstra's Algorithm | Finding minimum-cost routes |
| Binary Min-Heap | Efficient priority queue for Dijkstra's algorithm |
| SVG | Visual representation of the transport network |
| Visual Studio Code | Development environment |
| Live Server | Running the application locally |

## 4. Project Features

1. Selection of starting and destination stops.
2. Two route preferences: Fewest Stops (BFS) and Least Travel Time (Dijkstra).
3. Adjustable line-change penalty.
4. Automatic route calculation.
5. Display of travel time, connections and transfers.
6. Visual transport network map.
7. Highlighting of the selected route.
8. Handling of invalid or unavailable routes.

## 5. Transport Network Information

The project uses a sample transport network containing:

- **25 transport stops**
- **2 metro lines**
- **5 bus routes**
- Metro and bus connections represented as a graph.

Each connection contains information about the connected stops, transport line and estimated travel time.

**Note:** The transport network and travel times are sample project data. They should not be interpreted as official live transport schedules.

## 6. Algorithms Implemented

### A. Breadth-First Search (BFS)

BFS explores the graph level by level and finds a route using the minimum number of connections.

**Working:**
1. Start from the selected source stop.
2. Add the source to a queue.
3. Visit adjacent stops one by one.
4. Mark visited stops to avoid repeated exploration.
5. Stop when the destination is reached.
6. Reconstruct and display the selected route.

**Main objective:** Minimize the number of connections.

### B. Dijkstra's Algorithm

Dijkstra's algorithm finds a route with the minimum calculated cost.

The cost includes:
- Travel time between stops.
- Additional penalty when changing transport lines.

A binary Min-Heap is used as a priority queue to efficiently select the next lowest-cost state.

The algorithm tracks the current stop and transport line so that line-change penalties are calculated correctly.

**Main objective:** Minimize total route cost.

## 7. Project Structure

```text
Public-Transport-Route-Finder/
│
├── index.html       # Main webpage structure
├── styles.css       # User interface styling
├── data.js          # Transport network and stop data
├── router.js        # Graph construction and routing algorithms
├── app.js           # Application logic and map display
└── README.md        # Project documentation
```

## 8. How to Run the Project

### Requirements
- Visual Studio Code
- Google Chrome or another modern web browser
- Live Server extension in Visual Studio Code

### Steps

1. Download or extract the project folder.
2. Open Visual Studio Code.
3. Select **File → Open Folder**.
4. Open the `Public-Transport-Route-Finder` folder.
5. Ensure all project files are present.
6. Open `index.html`.
7. Right-click inside the editor.
8. Select **Open with Live Server**.
9. The application will open in your default browser.

## 9. How to Use the Application

1. Select the starting stop from the **From** dropdown.
2. Select the destination stop from the **To** dropdown.
3. Choose the route preference:
   - Fewest Stops (BFS)
   - Least Travel Time (Dijkstra)
4. Set the line-change penalty.
5. Click **Find Best Route**.
6. View the calculated route and journey details.
7. Observe the highlighted path on the transport network map.

## 10. Expected Output

The application displays:

- Selected source and destination.
- Route-finding algorithm used.
- Estimated travel time.
- Number of connections.
- Number of transfers.
- Selected transport route.
- Visual representation of the selected path.

The result may differ depending on the selected algorithm and line-change penalty.

## 11. Advantages

- Simple and user-friendly interface.
- Demonstrates practical applications of graph algorithms.
- Supports two different route-finding approaches.
- Considers transport line changes during cost calculation.
- Provides visual route representation.
- Can be extended with real-world transport information.

## 12. Limitations

- Uses sample transport network data.
- Travel times are estimates and are not live schedule information.
- Does not currently integrate GPS-based live tracking.
- Does not retrieve real-time bus or metro availability.
- Route results depend on the stops and connections defined in the dataset.

## 13. Future Enhancements

- Integration with real-time public transport APIs.
- GPS-based current-location detection.
- Live bus and metro tracking.
- Fare calculation and ticket information.
- Mobile-friendly application development.
- Additional transport routes and cities.
- Estimated arrival times using live traffic and schedule data.

## 14. Conclusion

The Public Transport Route Finder demonstrates how graph data structures and shortest-path algorithms can be applied to public transportation route planning.

By implementing Breadth-First Search and Dijkstra's Algorithm, the system provides two approaches to route selection: minimizing the number of connections and minimizing the calculated travel cost.

The project combines algorithmic concepts with a web-based interface and visual network representation, providing a practical demonstration of data structures and algorithms.

---

**Project Title:** Public Transport Route Finder  
**Project Type:** BTech Minor Project  
**Development Tools:** Visual Studio Code, HTML, CSS and JavaScript  
**Application Type:** Web-Based Application
