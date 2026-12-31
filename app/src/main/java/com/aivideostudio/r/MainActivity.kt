package com.aivideostudio.r

import android.app.Activity
import android.os.Bundle
import android.graphics.Color
import android.view.Gravity
import android.widget.*

class MainActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val layout = LinearLayout(this)
        layout.orientation = LinearLayout.VERTICAL
        layout.setPadding(24, 30, 24, 24)
        layout.setBackgroundColor(Color.rgb(18, 18, 32))

        fun heading(text: String, size: Float) {
            val view = TextView(this)
            view.text = text
            view.textSize = size
            view.setTextColor(Color.WHITE)
            view.gravity = Gravity.CENTER
            view.setPadding(8, 18, 8, 18)
            layout.addView(view)
        }

        heading("AI VIDEO STUDIO R", 26f)
        heading("Create Your Video With AI", 16f)

        val topic = EditText(this)
        topic.hint = "Enter your video topic..."
        topic.setTextColor(Color.WHITE)
        topic.setHintTextColor(Color.LTGRAY)
        topic.setPadding(16, 16, 16, 16)
        layout.addView(topic)

        heading("Select Language", 16f)

        val language = Spinner(this)
        val languages = arrayOf("Hindi", "Gujarati", "English")
        language.adapter = ArrayAdapter(
            this,
            android.R.layout.simple_spinner_dropdown_item,
            languages
        )
        layout.addView(language)

        heading("Video Duration", 16f)

        val duration = Spinner(this)
        val times = arrayOf(
            "1 Minute",
            "4 Minutes",
            "13 Minutes",
            "20 Minutes"
        )
        duration.adapter = ArrayAdapter(
            this,
            android.R.layout.simple_spinner_dropdown_item,
            times
        )
        layout.addView(duration)

        heading("Animation Style", 16f)

        val style = Spinner(this)
        val styles = arrayOf(
            "3D Cartoon",
            "2D Cartoon",
            "Realistic Animation"
        )
        style.adapter = ArrayAdapter(
            this,
            android.R.layout.simple_spinner_dropdown_item,
            styles
        )
        layout.addView(style)

        val button = Button(this)
        button.text = "CREATE VIDEO"
        layout.addView(button)

        button.setOnClickListener {
            val text = topic.text.toString().trim()

            if (text.isEmpty()) {
                topic.error = "Enter a video topic"
            } else {
                Toast.makeText(
                    this,
                    "Topic saved. AI generation will be connected next.",
                    Toast.LENGTH_LONG
                ).show()
            }
        }

        setContentView(layout)
    }
}
