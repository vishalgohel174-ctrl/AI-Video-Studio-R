package com.aivideostudio.r

object RealisticPrompt {

    fun create(topic: String): String {

        return """
Create an ultra-realistic cinematic 3D animated video.

STORY TOPIC:
$topic

CHARACTER ANIMATION:
- Realistic human body proportions.
- Natural walking and running.
- Realistic hand and leg movement.
- Natural eye blinking and eye movement.
- Accurate lip synchronization with speech.
- Natural mouth and facial expressions.
- Realistic ear and head movement.
- Natural breathing and body movement.

ENVIRONMENT:
- Trees and branches move naturally.
- Leaves sway with the wind.
- Hair and clothes respond to wind.
- Realistic water and environmental movement.

LIGHTING:
- Physically realistic lighting.
- Natural sunlight and reflections.
- Realistic contact shadows.
- Accurate character shadows on the ground.

CAMERA:
- Cinematic camera movement.
- Natural depth of field.
- Smooth scene transitions.
- Consistent character appearance.

QUALITY:
- Photorealistic 3D animation.
- Detailed skin, eyes and textures.
- Natural physics and motion.
- High-quality cinematic rendering.
- No frozen characters.
- No unnatural movement.
- No flickering or distorted faces.

Create a complete engaging story video.
        """.trimIndent()
    }
}
