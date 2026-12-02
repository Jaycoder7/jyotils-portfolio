import Link from 'next/link';
import Image from 'next/image';

export default function DiscoveryProject() {
  return (
    <main className="content-section discovery-feature">
      <Link className="discovery-back" href="/engineering#projects">← Engineering projects</Link>
      <header className="discovery-header">
        <p className="discovery-eyebrow">ECE 1100 · Georgia Tech · completed prototype</p>
        <h1>AI gesture-control glove</h1>
        <p className="discovery-lede">A small wearable that turns wrist movement into scrolling and desktop switching.</p>
        <div className="discovery-header-row">
          <a className="discovery-source" href="https://github.com/Jaycoder7/Jaycoder7-IMU_Glove_Motion_Detection">View source on GitHub ↗</a>
          <span>91.75% accuracy · 0.35 loss</span>
        </div>
      </header>
      <figure className="glove-photo">
        <a href="/projects/glove/completed-glove.jpeg" target="_blank" rel="noreferrer">
          <Image src="/projects/glove/completed-glove.jpeg" alt="Completed glove with the XIAO board secured across the hand and battery mounted near the wrist" width={3022} height={3739} unoptimized />
        </a>
        <figcaption>The assembled wearable, with the board and battery secured to the glove. Open any photo to see the original.</figcaption>
      </figure>
      <section>
        <p className="section-kicker">01 · Starting point</p><h2>The Problem</h2>
        <p>I wanted to turn wrist movements into computer commands. An IMU measures acceleration and rotation, but those changing readings need to be interpreted before a computer can act on them. This project gave me a hands-on way to connect sensor data, machine learning, embedded programming, and wireless communication in one wearable device.</p>
      </section>
      <figure className="glove-photo concept-sketch">
        <a href="/projects/glove/imu-direction-sketch.jpeg" target="_blank" rel="noreferrer">
          <Image src="/projects/glove/imu-direction-sketch.jpeg" alt="Hand-drawn IMU direction sketch showing x, y, and z axes on the wearable" width={4032} height={3024} unoptimized />
        </a>
        <figcaption>Early concept sketch mapping the IMU’s x, y, and z directions before the wearable was assembled.</figcaption>
      </figure>
      <section>
        <p className="section-kicker">02 · Direction</p><h2>Plan</h2>
        <p>The plan is to use a battery-powered wearable to turn four wrist gestures into desktop navigation commands. The XIAO nRF52840 Sense captures acceleration and rotation through its six-axis IMU. Labeled motion data is used to train a gesture classifier in Edge Impulse, and the exported model runs directly on the board. Recognized gestures are sent over Bluetooth Low Energy to a Python listener on the Mac, which maps them to scrolling up or down and switching between desktop Spaces. A 3.7 V, 380 mAh battery powers the wearable.</p>
      </section>
      <section>
        <p className="section-kicker">03 · Build</p><h2>The Process</h2>
        <p>For the final build, I used the Seeed XIAO nRF52840 Sense with its six-axis IMU and a 3.7 V, 380 mAh battery. I chose the XIAO because its smaller form factor suited the compact wearable needed for this project. The sensor supplies three accelerometer channels and three gyroscope channels. The firmware collects these readings into the input buffer expected by the exported Edge Impulse model. It converts acceleration readings to metres per second squared and samples at the model’s configured frequency.</p>
      </section>
      <div className="glove-build-photos">
        <figure className="glove-photo">
          <a href="/projects/glove/assembly.jpeg" target="_blank" rel="noreferrer">
            <Image src="/projects/glove/assembly.jpeg" alt="XIAO board positioned on the glove during assembly at the workbench" width={3022} height={2948} unoptimized />
          </a>
          <figcaption>Positioning the compact board on the glove during assembly.</figcaption>
        </figure>
        <figure className="glove-photo">
          <a href="/projects/glove/board-detail.jpeg" target="_blank" rel="noreferrer">
            <Image src="/projects/glove/board-detail.jpeg" alt="Close-up of the Seeed Studio XIAO board and stitching on the glove" width={3024} height={4032} unoptimized />
          </a>
          <figcaption>A closer look at the XIAO and its mounting on the fabric.</figcaption>
        </figure>
      </div>
      <section>
        <h2>Improving the model</h2>
        <p>I had to tune the training setup before the gestures became dependable. First, I normalized the motion data so readings arrived on a more consistent scale. I then let the learning rate increase gradually from 0.0005 to 0.0011 rather than starting at the final value. Finally, I increased the training cycles from 30 to 40. Together, those changes gave the classifier steadier input and more opportunity to learn the differences between gestures.</p>
        <p>At the beginning, accuracy was low and loss was high enough that the gestures were not dependable. I treated that as a data and training problem, then revised the pipeline instead of changing the interaction design. Normalizing the motion data made the inputs more consistent. A gradual learning-rate schedule starting at 0.0005 and increasing to 0.0011 gave training a steadier progression. Increasing the training cycles from 30 to 40 gave the model more passes to separate similar wrist movements. The completed run shown below reached 91.7% validation accuracy and 0.35 loss.</p>
      </section>
      <figure className="glove-photo glove-training">
        <a href="/projects/glove/training-final.png" target="_blank" rel="noreferrer">
          <Image src="/projects/glove/training-final.png" alt="Completed Edge Impulse training with 40 cycles, a 0.0011 learning rate, 91.7 percent validation accuracy and 0.35 loss" width={3584} height={2116} unoptimized />
        </a>
        <figcaption>Completed training in Edge Impulse with a 20% validation split and the quantized int8 model selected. Open the screenshot to inspect the settings and confusion matrix.</figcaption>
      </figure>
      <figure className="glove-video">
        <video controls playsInline preload="metadata" poster="/projects/glove/completed-glove.jpeg">
          <source src="/projects/glove/demo-small.m4v" type="video/mp4" />
          Your browser does not support this video format.
        </video>
        <figcaption>Demo of the finished glove controlling desktop navigation with wrist gestures.</figcaption>
      </figure>
      <section>
        <p className="section-kicker">04 · Interaction</p><h2>Final controls</h2>
        <p>The glove controls desktop navigation. Wrist-up scrolls upward and wrist-down scrolls downward. Wrist-left switches to the previous macOS desktop Space, while wrist-right switches to the next one. The model runs on the board itself. After classifying a window of motion, the firmware sends the highest-scoring gesture over Bluetooth Low Energy if its score reaches 0.80. This transmission threshold is separate from the model’s measured accuracy.</p>
        <p>A Python listener on the Mac receives the gesture labels and maps them to scrolling or keyboard commands. The firmware prints prediction scores over serial, and the listener prints received messages. Those two points make it possible to inspect the recognition stage and the computer-action stage separately. The repository includes the Arduino sketch, exported model library, Python listener, and its dependencies.</p>
      </section>
      <section>
        <p className="section-kicker">05 · Result</p><h2>The Outcome</h2>
        <p>The completed prototype controls screen switching and scrolling using wrist gestures. I recorded a final accuracy of 91.75% and a loss of 0.35; the Edge Impulse screenshot displays 91.7% validation accuracy. The confusion matrix shows that some gestures still need work, including confusion between idle and wrist-down. These validation results describe the classifier, while testing the complete wearable also involves the Bluetooth connection and the computer’s response to each command.</p>
        <p>On-device inference became part of the finished implementation. This connected the physical sensor readings to an actual operating-system action and gave me practice integrating embedded hardware with computer-side software. The final build also narrowed the application to four clearly defined navigation commands, which made the interaction straightforward to demonstrate.</p>
        <p>A useful next iteration would examine repeated commands during held gestures and compare recognition across users or mounting positions. Those measurements would help establish how consistently the glove works beyond the current demonstration. Presentation-specific controls and vibration feedback remain possible extensions. The finished code provides a starting point for testing those changes.</p>
      </section>
    </main>
  );
}
